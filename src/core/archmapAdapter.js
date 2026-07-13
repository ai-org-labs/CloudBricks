import { parse, render, validateRenderedSvgPorts } from "../../vendor/archmap/archmap.js?v=20260713-archmap-fit";
import { validateArchitecture } from "./diagnostics.js";

const KIND_BY_TYPE = {
  "gcp.project": "runtime_service",
  "gcp.vpc": "vpc",
  "gcp.subnet": "subnet",
  "gcp.vm": "vm",
  "gcp.firewall": "firewall",
  "gcp.serviceAccount": "service_account",
  "gcp.gkeCluster": "kubernetes_cluster",
  "gcp.loadBalancer": "load_balancer",
  "gcp.cloudRun": "serverless_service",
  "gcp.pubsubTopic": "topic",
  "gcp.pubsubSubscription": "queue",
  "gcp.workflows": "workflow",
  "gcp.vpcServiceControl": "network_boundary",
  "gcp.vpcPeering": "network_link",
  "gcp.spanner": "relational_database",
  "gcp.bigQuery": "data_warehouse",
  "gcp.monitoringPack": "monitoring"
};

const LAYER_BY_FAMILY = {
  foundation: "runtime",
  network: "network",
  compute: "runtime",
  gke: "runtime",
  "load-balancing": "edge",
  serverless: "runtime",
  eventing: "messaging",
  "control-flow": "runtime",
  security: "network",
  data: "data",
  analytics: "data",
  observability: "operations",
  iam: "identity",
  "schema-driven": "external",
  extension: "external"
};

const FLOW_BY_RELATIONSHIP = {
  contains: "deployment",
  dependsOn: "deployment",
  references: "request",
  iamGrant: "permission_grant",
  peering: "network_route",
  attachment: "deployment",
  observes: "monitoring"
};

const FLOW_BY_FLOW = {
  traffic: "request",
  data: "data_access",
  control: "admin_operation",
  publish: "event_publish",
  subscribe: "event_subscribe",
  trigger: "admin_operation",
  export: "batch",
  read: "data_read",
  write: "data_write"
};

const CONCEPTUAL_CONTAINER_TYPES = new Set(["gcp.project", "gcp.vpc", "gcp.subnet", "gcp.vpcServiceControl"]);
const IDENTITY_TYPES = new Set(["gcp.serviceAccount"]);

function archId(id) {
  const normalized = String(id).replace(/[^A-Za-z0-9_-]/g, "_");
  return /^[A-Za-z]/.test(normalized) ? normalized : `N_${normalized}`;
}

function zoneIdFor(resource) {
  return `zone_${archId(resource.id)}`;
}

function boundaryIdFor(resource) {
  return `boundary_${archId(resource.id)}`;
}

function quote(value) {
  return JSON.stringify(String(value ?? ""));
}

function yamlList(values, indent = 6) {
  if (!values?.length) return "[]";
  const pad = " ".repeat(indent);
  return `\n${values.map((value) => `${pad}- ${archId(value)}`).join("\n")}`;
}

function resourceZone(resource) {
  if (resource.type === "gcp.vpcServiceControl") return "security";
  if (resource.type.startsWith("schema.") || resource.type === "raw.extension") return "extensions";
  return resource.type.startsWith("gcp.") ? "gcp" : "external";
}

function resourceLayer(resource) {
  const family = resource.type.startsWith("schema.") ? "schema-driven" : resource.type === "raw.extension" ? "extension" : "";
  const inferred = resource.family || family;
  return LAYER_BY_FAMILY[inferred] || LAYER_BY_FAMILY[resource.type.split(".")[1]] || "runtime";
}

function graphLabelForFlow(flow) {
  return [flow.protocol, flow.port, flow.action].filter(Boolean).join(" / ") || flow.type;
}

export function architectureToArchmapSource(architecture) {
  const diagnostics = validateArchitecture(architecture);
  const lines = ["graph LR"];
  const nodes = new Map();
  const syntheticNodes = [];
  const visibleResources = architecture.resources.filter((resource) => !CONCEPTUAL_CONTAINER_TYPES.has(resource.type) && !IDENTITY_TYPES.has(resource.type));
  const conceptualContainers = architecture.resources.filter((resource) => CONCEPTUAL_CONTAINER_TYPES.has(resource.type));
  const identityResources = architecture.resources.filter((resource) => IDENTITY_TYPES.has(resource.type));
  const byId = new Map(architecture.resources.map((resource) => [resource.id, resource]));
  const identityIds = new Set(identityResources.map((resource) => resource.id));
  const principalByNode = new Map();
  const attachmentByIdentity = new Map();
  const containsByParent = new Map();
  for (const rel of architecture.relationships.filter((rel) => rel.type === "contains")) {
    if (!containsByParent.has(rel.from)) containsByParent.set(rel.from, []);
    containsByParent.get(rel.from).push(rel.to);
  }
  for (const rel of architecture.relationships.filter((rel) => ["iamGrant", "references", "dependsOn"].includes(rel.type))) {
    if (!identityIds.has(rel.from) || !visibleResources.some((resource) => resource.id === rel.to)) continue;
    if (!attachmentByIdentity.has(rel.from)) attachmentByIdentity.set(rel.from, rel.to);
    if (!principalByNode.has(rel.to)) principalByNode.set(rel.to, rel.from);
  }

  const directVisibleOrZoneChildren = (containerId) => {
    const out = [];
    for (const childId of containsByParent.get(containerId) || []) {
      const child = byId.get(childId);
      if (!child) continue;
      if (child.type === "gcp.vpcServiceControl") out.push(boundaryIdFor(child));
      else if (CONCEPTUAL_CONTAINER_TYPES.has(child.type)) out.push(zoneIdFor(child));
      else out.push(child.id);
    }
    return out;
  };

  const ensureScopePlaceholder = (container) => {
    const id = `${container.id}-scope`;
    if (!syntheticNodes.some((node) => node.id === id)) {
      syntheticNodes.push({
        id,
        label: `${container.label} scope`,
        zone: container.type === "gcp.vpcServiceControl" ? "security" : zoneIdFor(container),
        layer: container.type === "gcp.vpcServiceControl" ? "network" : "network",
        kind: container.type === "gcp.project" ? "cloud" : container.type === "gcp.subnet" ? "subnet" : "network_boundary",
        description: `${container.type} represented as an Archmap ${container.type === "gcp.vpcServiceControl" ? "boundary" : "zone"}.`
      });
    }
    return id;
  };
  const groups = [
    { id: "Network", label: "Network", match: (resource) => ["gcp.vpc", "gcp.subnet", "gcp.firewall", "gcp.vpcPeering", "gcp.loadBalancer"].includes(resource.type) },
    { id: "Runtime", label: "Runtime", match: (resource) => ["gcp.vm", "gcp.gkeCluster", "gcp.cloudRun", "gcp.workflows"].includes(resource.type) },
    { id: "Eventing", label: "Eventing", match: (resource) => ["gcp.pubsubTopic", "gcp.pubsubSubscription"].includes(resource.type) },
    { id: "Data", label: "Data", match: (resource) => ["gcp.spanner", "gcp.bigQuery"].includes(resource.type) },
    { id: "SecurityObservability", label: "Security and Observability", match: (resource) => ["gcp.vpcServiceControl", "gcp.monitoringPack"].includes(resource.type) },
    { id: "Extensions", label: "Extensions", match: (resource) => resource.type.startsWith("schema.") || resource.type === "raw.extension" }
  ];

  const rendered = new Set();
  for (const group of groups) {
    const members = visibleResources.filter((resource) => group.match(resource));
    if (!members.length) continue;
    lines.push(`  subgraph ${group.id}[${group.label}]`);
    for (const resource of members) {
      const id = archId(resource.id);
      nodes.set(resource.id, id);
      rendered.add(resource.id);
      const shape = resource.type === "gcp.spanner" || resource.type === "gcp.bigQuery" ? `(${quote(resource.label).slice(1, -1)})` : `[${resource.label}]`;
      lines.push(`    ${id}${shape}`);
    }
    lines.push("  end");
  }
  for (const resource of visibleResources.filter((resource) => !rendered.has(resource.id))) {
    const id = archId(resource.id);
    nodes.set(resource.id, id);
    const shape = resource.type === "gcp.spanner" || resource.type === "gcp.bigQuery" ? `(${quote(resource.label).slice(1, -1)})` : `[${resource.label}]`;
    lines.push(`  ${id}${shape}`);
  }

  for (const container of conceptualContainers) {
    const children = directVisibleOrZoneChildren(container.id);
    if (children.length === 0) ensureScopePlaceholder(container);
  }
  if (syntheticNodes.length) {
    lines.push("  subgraph ConceptScopes[Concept scopes]");
    for (const node of syntheticNodes) {
      nodes.set(node.id, archId(node.id));
      lines.push(`    ${archId(node.id)}[${node.label}]`);
    }
    lines.push("  end");
  }

  for (const rel of architecture.relationships) {
    if (rel.type === "contains") continue;
    if (!nodes.has(rel.from) || !nodes.has(rel.to)) continue;
    lines.push(`  ${nodes.get(rel.from)} -->|${rel.type}| ${nodes.get(rel.to)}`);
  }
  for (const flow of architecture.flows) {
    if (!nodes.has(flow.from) || !nodes.has(flow.to)) continue;
    lines.push(`  ${nodes.get(flow.from)} -->|${graphLabelForFlow(flow)}| ${nodes.get(flow.to)}`);
  }

  const projects = conceptualContainers.filter((resource) => resource.type === "gcp.project");
  const vpcs = conceptualContainers.filter((resource) => resource.type === "gcp.vpc");
  const subnets = conceptualContainers.filter((resource) => resource.type === "gcp.subnet");
  const perimeters = conceptualContainers.filter((resource) => resource.type === "gcp.vpcServiceControl");
  const containerChildRefs = (container) => {
    const children = directVisibleOrZoneChildren(container.id);
    return children.length ? children : [ensureScopePlaceholder(container)];
  };
  const nestedContainerMembers = new Set([...projects, ...vpcs, ...subnets, ...perimeters].flatMap((container) => containsByParent.get(container.id) || []));
  const gcpContains = [
    ...visibleResources.filter((resource) => resourceZone(resource) === "gcp" && !nestedContainerMembers.has(resource.id)).map((resource) => resource.id),
    ...(projects.length ? projects : vpcs).map(zoneIdFor)
  ];
  const securityContains = [
    ...visibleResources.filter((resource) => resourceZone(resource) === "security").map((resource) => resource.id),
    ...perimeters.map(boundaryIdFor)
  ];
  const extensionContains = visibleResources.filter((resource) => resourceZone(resource) === "extensions").map((resource) => resource.id);

  const metadata = [
    "---",
    `title: ${quote(architecture.metadata?.name || "CloudBricks Architecture")}`,
    "nodes:",
    ...visibleResources.flatMap((resource) => {
      const id = archId(resource.id);
      return [
        `  ${id}:`,
        `    label: ${quote(resource.label)}`,
        `    zone: ${resourceZone(resource)}`,
        `    layer: ${resourceLayer(resource)}`,
        `    kind: ${KIND_BY_TYPE[resource.type] || (resource.type.startsWith("schema.") ? "object_storage" : "artifact_registry")}`,
        "    provider: gcp",
        ...(principalByNode.has(resource.id) ? [`    principal: ${archId(principalByNode.get(resource.id))}`] : []),
        `    description: ${quote(`${resource.type} / owner ${resource.management?.owner || "unknown"}`)}`,
        `    tags: [${[resource.support, resource.management?.owner].filter(Boolean).map(quote).join(", ")}]`
      ];
    }),
    ...syntheticNodes.flatMap((node) => [
      `  ${archId(node.id)}:`,
      `    label: ${quote(node.label)}`,
      `    zone: ${node.zone}`,
      `    layer: ${node.layer}`,
      `    kind: ${node.kind}`,
      "    provider: gcp",
      `    description: ${quote(node.description)}`,
      "    tags: [\"concept-scope\"]"
    ]),
    "edges:",
    ...architecture.relationships.flatMap((rel) => {
      if (rel.type === "contains") return [];
      if (!nodes.has(rel.from) || !nodes.has(rel.to)) return [];
      const id = archId(rel.id);
      return [
        `  ${id}:`,
        `    from: ${nodes.get(rel.from)}`,
        `    to: ${nodes.get(rel.to)}`,
        `    label: ${quote(rel.type)}`,
        `    flow: ${FLOW_BY_RELATIONSHIP[rel.type] || "request"}`,
        `    boundaryCrossing: ${rel.type === "peering" || rel.type === "iamGrant"}`
      ];
    }),
    ...architecture.flows.flatMap((flow) => {
      if (!nodes.has(flow.from) || !nodes.has(flow.to)) return [];
      const id = archId(flow.id);
      return [
        `  ${id}:`,
        `    from: ${nodes.get(flow.from)}`,
        `    to: ${nodes.get(flow.to)}`,
        `    label: ${quote(graphLabelForFlow(flow))}`,
        `    flow: ${FLOW_BY_FLOW[flow.action] || FLOW_BY_FLOW[flow.type] || "request"}`,
        `    protocol: ${quote(flow.protocol || flow.action || flow.type)}`,
        `    boundaryCrossing: ${Boolean(flow.properties?.crossesBoundary)}`
      ];
    }),
    "zones:",
    "  gcp:",
    "    label: Google Cloud",
    "    kind: cloud",
    "    provider: gcp",
    `    contains: ${yamlList(gcpContains)}`,
    ...projects.flatMap((project) => [
      `  ${zoneIdFor(project)}:`,
      `    label: ${quote(project.properties?.projectId || project.label)}`,
      "    kind: cloud",
      "    provider: gcp",
      `    contains: ${yamlList(containerChildRefs(project))}`,
      `    description: ${quote("Google Cloud Project is an administrative resource scope for APIs, IAM, billing, and contained resources.")}`
    ]),
    ...vpcs.flatMap((vpc) => [
      `  ${zoneIdFor(vpc)}:`,
      `    label: ${quote(vpc.properties?.name || vpc.label)}`,
      "    kind: network",
      "    provider: gcp",
      `    contains: ${yamlList(containerChildRefs(vpc))}`,
      `    description: ${quote("VPC is a network zone containing subnetworks, routes, peering, firewall policy, and workloads.")}`
    ]),
    ...subnets.flatMap((subnet) => [
      `  ${zoneIdFor(subnet)}:`,
      `    label: ${quote(subnet.properties?.name || subnet.label)}`,
      "    kind: subnet",
      "    provider: gcp",
      `    contains: ${yamlList(containerChildRefs(subnet))}`,
      `    description: ${quote(`Subnet CIDR ${subnet.properties?.cidr || ""} in ${subnet.properties?.region || "region"}.`)}`
    ]),
    "  security:",
    "    label: Security Boundaries",
    "    kind: network",
    `    contains: ${yamlList(securityContains)}`,
    "  extensions:",
    "    label: Schema and Raw Extensions",
    "    kind: provider",
    `    contains: ${yamlList(extensionContains)}`,
    "boundaries:",
    "  cloudbricks_security_boundary:",
    "    label: Policy and Trust Boundary",
    "    kind: trust_boundary",
    `    contains: ${yamlList([...securityContains, ...gcpContains.filter((id) => architecture.resources.find((resource) => resource.id === id)?.type.includes("firewall"))])}`,
    ...perimeters.flatMap((perimeter) => [
      `  ${boundaryIdFor(perimeter)}:`,
      `    label: ${quote(perimeter.properties?.name || perimeter.label)}`,
      "    kind: policy_boundary",
      `    contains: ${yamlList(containerChildRefs(perimeter))}`,
      `    description: ${quote("VPC Service Controls is a policy boundary, not a deployable component node.")}`
    ]),
    "data:",
    "  cloudbricks_data:",
    "    label: Architecture Data",
    "    classification: internal",
    `    storedIn: ${yamlList(architecture.resources.filter((resource) => ["gcp.spanner", "gcp.bigQuery"].includes(resource.type)).map((resource) => resource.id))}`,
    `    flows: ${yamlList(architecture.flows.filter((flow) => flow.type === "data").map((flow) => flow.id))}`,
    "identities:",
    ...identityResources.flatMap((resource) => [
      `  ${archId(resource.id)}:`,
      "    kind: service_account",
      "    provider: gcp",
      ...(attachmentByIdentity.has(resource.id) ? [`    attachedTo: ${archId(attachmentByIdentity.get(resource.id))}`] : []),
      `    description: ${quote("Runtime principal for a workload. A service account key would be modeled separately as a credential.")}`
    ]),
    "permissions:",
    ...architecture.relationships.flatMap((rel) => {
      if (rel.type !== "iamGrant" || !identityIds.has(rel.from)) return [];
      const id = archId(rel.id);
      return [
        `  ${id}:`,
        `    principal: ${archId(rel.from)}`,
        "    action: use",
        `    resource: ${archId(rel.to)}`,
        `    role: ${quote(rel.properties?.role || "roles/viewer")}`
      ];
    }),
    "validation:",
    ...diagnostics.map((item) => `  ${archId(item.id)}: { severity: ${item.severity}, message: ${quote(item.title)}, refs: [${item.refs.map(quote).join(", ")}] }`),
    "view:",
    "  default:",
    "    base: overview",
    "    overlays: [subgraph, zone, boundary, dataflow, permission, validation]"
  ];

  return [...lines, ...metadata].join("\n");
}

export function renderArchmapSvg(architecture, view = "overview", options = {}) {
  const source = architectureToArchmapSource(architecture);
  const model = parse(source);
  const renderOptions = {
    baseView: view,
    renderMode: "2d",
    overlays: ["subgraph", "zone", "boundary", "dataflow", "permission", "validation"],
    ...options,
    baseView: options.baseView || view,
    renderMode: "full"
  };
  if (options.renderMode) renderOptions.renderMode = options.renderMode;
  else renderOptions.renderMode = "2d";
  const result = render(model, renderOptions);
  const svg = result.svg || "";
  const validation = svg ? validateRenderedSvgPorts(svg) : [];
  return { source, model, svg, validation };
}
