import { getCatalogEntry } from "./catalog.js";

const SEVERITY_ORDER = { info: 0, warning: 1, error: 2, critical: 3 };

function diagnostic(id, severity, title, detail, refs = [], suggestion = "") {
  return { id, severity, title, detail, refs, suggestion };
}

function ipToInt(ip) {
  return ip.split(".").reduce((acc, part) => (acc << 8) + Number(part), 0) >>> 0;
}

function cidrRange(cidr) {
  const [ip, prefixRaw] = String(cidr).split("/");
  const prefix = Number(prefixRaw);
  if (!ip || !Number.isInteger(prefix) || prefix < 0 || prefix > 32) return null;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const start = ipToInt(ip) & mask;
  const size = 2 ** (32 - prefix);
  return { start, end: start + size - 1 };
}

function rangesOverlap(a, b) {
  return a.start <= b.end && b.start <= a.end;
}

function sameVpc(architecture, aId, bId) {
  const parentOf = (id) => {
    let current = id;
    for (let i = 0; i < 8; i += 1) {
      const rel = architecture.relationships.find((item) => item.type === "contains" && item.to === current);
      if (!rel) return current;
      current = rel.from;
      const resource = architecture.resources.find((item) => item.id === current);
      if (resource?.type === "gcp.vpc") return resource.id;
    }
    return current;
  };
  return parentOf(aId) === parentOf(bId);
}

function firewallAllows(architecture, flow) {
  if (flow.type !== "traffic") return true;
  if (sameVpc(architecture, flow.from, flow.to)) {
    return architecture.resources.some((resource) => {
      if (resource.type !== "gcp.firewall") return false;
      const ports = resource.properties.ports || [];
      const protocol = resource.properties.protocol || "tcp";
      return protocol === flow.protocol && ports.map(String).includes(String(flow.port));
    });
  }
  const directPeering = architecture.relationships.some((rel) =>
    rel.type === "peering" &&
    ((rel.from === flow.from && rel.to === flow.to) || (rel.from === flow.to && rel.to === flow.from))
  );
  return directPeering;
}

export function validateArchitecture(architecture) {
  const diagnostics = [];
  const resourceIds = new Set(architecture.resources.map((resource) => resource.id));

  for (const resource of architecture.resources) {
    const entry = getCatalogEntry(resource.type);
    if (!entry) {
      diagnostics.push(diagnostic("CAT-UNKNOWN", "warning", "Unknown catalog resource", `${resource.type} is retained as opaque IR but has no catalog entry.`, [resource.id], "Convert to Raw Extension or add a Service Pack."));
      continue;
    }
    for (const required of entry.required || []) {
      if (resource.properties?.[required] === undefined || resource.properties?.[required] === "") {
        diagnostics.push(diagnostic("VAL-REQUIRED", "error", "Required property missing", `${resource.label} requires ${required}.`, [resource.id], `Set ${required} before generation or deployment preview.`));
      }
    }
    if (resource.type === "gcp.loadBalancer" && resource.properties.kind === "XLB") {
      diagnostics.push(diagnostic("LB-NORMALIZE", "info", "External LB normalized", "XLB is a user label and should resolve to an official External Application or Network Load Balancer kind.", [resource.id], "Use EXTERNAL_MANAGED for HTTPS Cloud Run backends."));
    }
    if (resource.type === "gcp.firewall" && (resource.properties.sourceRanges || []).includes("0.0.0.0/0")) {
      diagnostics.push(diagnostic("NET-PUBLIC-FW", "critical", "Public ingress firewall", "0.0.0.0/0 opens ingress to the internet.", [resource.id], "Restrict source ranges or require an explicit risk acceptance."));
    }
    if (resource.type === "gcp.pubsubSubscription" && !resource.properties.deadLetterTopic) {
      diagnostics.push(diagnostic("PUB-DLQ", "warning", "Dead-letter topic missing", "Subscription retry behavior is less observable without a DLQ.", [resource.id], "Attach a DLQ topic and alert on undeliverable messages."));
    }
    if (resource.management?.owner === "terraform" && resource.management?.generatedBy === "kubernetes-controller") {
      diagnostics.push(diagnostic("OWN-CONFLICT", "critical", "Controller ownership conflict", "A controller-generated resource is also marked Terraform-managed.", [resource.id], "Return ownership to the controller or model a separate Terraform-owned resource."));
    }
  }

  const subnets = architecture.resources.filter((resource) => resource.type === "gcp.subnet");
  for (let i = 0; i < subnets.length; i += 1) {
    for (let j = i + 1; j < subnets.length; j += 1) {
      const left = cidrRange(subnets[i].properties.cidr);
      const right = cidrRange(subnets[j].properties.cidr);
      if (left && right && rangesOverlap(left, right)) {
        diagnostics.push(diagnostic("NET-CIDR-OVERLAP", "error", "Subnet CIDR overlap", `${subnets[i].properties.cidr} overlaps ${subnets[j].properties.cidr}.`, [subnets[i].id, subnets[j].id], "Choose non-overlapping regional ranges."));
      }
    }
  }

  for (const rel of architecture.relationships) {
    if (!resourceIds.has(rel.from) || !resourceIds.has(rel.to)) {
      diagnostics.push(diagnostic("GR-DANGLING-REL", "error", "Dangling relationship", `${rel.type} references a missing resource.`, [rel.from, rel.to], "Reconnect or remove the relationship."));
    }
  }

  for (const flow of architecture.flows) {
    if (!resourceIds.has(flow.from) || !resourceIds.has(flow.to)) {
      diagnostics.push(diagnostic("GR-DANGLING-FLOW", "error", "Dangling flow", `${flow.type} references a missing resource.`, [flow.from, flow.to], "Reconnect or remove the flow."));
      continue;
    }
    if (flow.type === "traffic" && !firewallAllows(architecture, flow)) {
      diagnostics.push(diagnostic("NET-REACHABILITY", "error", "Traffic is not reachable", `${flow.protocol || "traffic"} ${flow.port || ""} from ${flow.from} to ${flow.to} is not allowed by firewall or direct peering.`, [flow.from, flow.to], "Add a firewall rule, direct peering, Private Service Connect, or adjust routing."));
    }
  }

  const peeredPairs = architecture.relationships.filter((rel) => rel.type === "peering");
  for (const flow of architecture.flows.filter((item) => item.type === "traffic")) {
    const direct = peeredPairs.some((rel) => (rel.from === flow.from && rel.to === flow.to) || (rel.to === flow.from && rel.from === flow.to));
    const viaHub = peeredPairs.some((left) => peeredPairs.some((right) => left.from === right.from && left.to === flow.from && right.to === flow.to));
    if (!direct && viaHub) {
      diagnostics.push(diagnostic("PEER-NON-TRANSITIVE", "error", "VPC peering is non-transitive", `${flow.from} cannot reach ${flow.to} through a hub peering route.`, [flow.from, flow.to], "Create direct peering, use NCC/Cloud Router design, or choose a hub service that supports transit."));
    }
  }

  const boundaries = architecture.resources.filter((resource) => resource.type === "gcp.vpcServiceControl");
  for (const boundary of boundaries) {
    const protectedIds = new Set(architecture.relationships.filter((rel) => rel.type === "contains" && rel.from === boundary.id).map((rel) => rel.to));
    for (const flow of architecture.flows) {
      if (protectedIds.has(flow.to) && !protectedIds.has(flow.from)) {
        diagnostics.push(diagnostic("VPCSC-CROSS-BOUNDARY", boundary.properties.mode === "dry-run" ? "warning" : "critical", "Boundary crossing detected", `${flow.from} accesses protected ${flow.to}.`, [boundary.id, flow.from, flow.to], "Add explicit ingress/egress policy and inspect dry-run logs before enforce mode."));
      }
    }
  }

  return diagnostics.sort((a, b) => SEVERITY_ORDER[b.severity] - SEVERITY_ORDER[a.severity] || a.id.localeCompare(b.id));
}

export function wellArchitectedReview(architecture, diagnostics = validateArchitecture(architecture)) {
  const hasMonitoring = architecture.resources.some((resource) => resource.type === "gcp.monitoringPack");
  const hasPublicCritical = diagnostics.some((item) => item.id === "NET-PUBLIC-FW" || item.id === "VPCSC-CROSS-BOUNDARY");
  const hasDlqWarning = diagnostics.some((item) => item.id === "PUB-DLQ");
  return [
    {
      pillar: "Security",
      status: hasPublicCritical ? "needs-work" : "ok",
      recommendation: hasPublicCritical ? "Resolve public ingress or boundary crossing before approval." : "No critical security diagnostic is open."
    },
    {
      pillar: "Reliability",
      status: hasDlqWarning ? "needs-work" : "ok",
      recommendation: hasDlqWarning ? "Add dead-letter handling to event paths." : "Event reliability guardrails are present."
    },
    {
      pillar: "Operational Excellence",
      status: hasMonitoring ? "ok" : "needs-work",
      recommendation: hasMonitoring ? "Monitoring pack is attached." : "Attach dashboard, alert, SLO, and log-based metrics."
    },
    {
      pillar: "Cost",
      status: architecture.resources.some((resource) => resource.type === "gcp.spanner") ? "review" : "ok",
      recommendation: "Review always-on managed services and add budget alerts in generated output."
    },
    {
      pillar: "Performance",
      status: "review",
      recommendation: "Validate region, load balancer type, and data location against user traffic."
    }
  ];
}

export function generationSupportMatrix(architecture) {
  const targets = ["terraform", "configConnector", "kubernetes", "workflowsYaml", "monitoringJson", "apiJson", "go", "sql"];
  return architecture.resources.map((resource) => {
    const entry = getCatalogEntry(resource.type);
    const outputs = new Set(entry?.outputs || []);
    return {
      id: resource.id,
      label: resource.label,
      type: resource.type,
      support: resource.support,
      targets: targets.map((target) => ({
        target,
        status: outputs.has(target) ? "supported" : resource.support === "raw-extension" ? "opaque" : "unsupported"
      }))
    };
  });
}
