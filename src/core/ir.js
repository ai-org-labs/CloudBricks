import { getCatalogEntry, OWNERS } from "./catalog.js";

export const RELATIONSHIP_TYPES = [
  "contains",
  "dependsOn",
  "references",
  "iamGrant",
  "peering",
  "attachment",
  "observes"
];

export const FLOW_TYPES = ["traffic", "data", "control"];

export function createArchitecture(name = "cloudbricks-workspace") {
  return {
    apiVersion: "cloudbricks.dev/v1alpha1",
    kind: "Architecture",
    metadata: {
      name,
      createdAt: new Date().toISOString(),
      source: "CloudBricks IDE",
      requirementsBaseline: "CloudBricks_GoogleCloud_Requirements_Definition_v1.0"
    },
    resources: [],
    relationships: [],
    flows: [],
    policies: [],
    observability: [],
    imports: [],
    history: []
  };
}

export function cloneArchitecture(architecture) {
  return JSON.parse(JSON.stringify(architecture));
}

export function createResource(type, overrides = {}) {
  const entry = getCatalogEntry(type);
  if (!entry) {
    throw new Error(`Unknown catalog type: ${type}`);
  }
  const id = overrides.id || `${type.replace(/[^a-z0-9]+/gi, "-")}-${Math.random().toString(36).slice(2, 7)}`;
  return {
    id,
    type,
    label: overrides.label || entry.label,
    support: entry.support,
    owner: overrides.owner || "terraform",
    scope: overrides.scope || "",
    parentRef: overrides.parentRef || "",
    properties: { ...entry.defaults, ...(overrides.properties || {}) },
    management: {
      owner: overrides.owner || "terraform",
      generatedBy: overrides.generatedBy || "cloudbricks",
      locked: Boolean(overrides.locked)
    },
    provenance: overrides.provenance || [{ source: "user", confidence: "authored" }],
    opaque: overrides.opaque || {},
    position: overrides.position || { x: 120, y: 120 }
  };
}

export function addResource(architecture, type, overrides = {}) {
  const next = cloneArchitecture(architecture);
  const resource = createResource(type, overrides);
  next.resources.push(resource);
  next.history.push({ at: new Date().toISOString(), action: "resource.add", resourceId: resource.id });
  return next;
}

export function updateResource(architecture, id, patch) {
  const next = cloneArchitecture(architecture);
  const resource = next.resources.find((item) => item.id === id);
  if (!resource) throw new Error(`Resource not found: ${id}`);
  Object.assign(resource, patch);
  if (patch.properties) resource.properties = { ...resource.properties, ...patch.properties };
  if (patch.management) resource.management = { ...resource.management, ...patch.management };
  next.history.push({ at: new Date().toISOString(), action: "resource.update", resourceId: id });
  return next;
}

export function removeResource(architecture, id) {
  const next = cloneArchitecture(architecture);
  next.resources = next.resources.filter((resource) => resource.id !== id);
  next.relationships = next.relationships.filter((rel) => rel.from !== id && rel.to !== id);
  next.flows = next.flows.filter((flow) => flow.from !== id && flow.to !== id);
  next.history.push({ at: new Date().toISOString(), action: "resource.remove", resourceId: id, destructive: true });
  return next;
}

export function addRelationship(architecture, relationship) {
  if (!RELATIONSHIP_TYPES.includes(relationship.type)) {
    throw new Error(`Invalid relationship type: ${relationship.type}`);
  }
  const next = cloneArchitecture(architecture);
  next.relationships.push({
    id: relationship.id || `rel-${Math.random().toString(36).slice(2, 8)}`,
    type: relationship.type,
    from: relationship.from,
    to: relationship.to,
    properties: relationship.properties || {}
  });
  next.history.push({ at: new Date().toISOString(), action: `relationship.${relationship.type}` });
  return next;
}

export function addFlow(architecture, flow) {
  if (!FLOW_TYPES.includes(flow.type)) {
    throw new Error(`Invalid flow type: ${flow.type}`);
  }
  const next = cloneArchitecture(architecture);
  next.flows.push({
    id: flow.id || `flow-${Math.random().toString(36).slice(2, 8)}`,
    type: flow.type,
    from: flow.from,
    to: flow.to,
    protocol: flow.protocol || "",
    port: flow.port ?? null,
    action: flow.action || "",
    properties: flow.properties || {}
  });
  next.history.push({ at: new Date().toISOString(), action: `flow.${flow.type}` });
  return next;
}

export function normalizeArchitecture(input) {
  const architecture = {
    ...createArchitecture(input?.metadata?.name || "imported"),
    ...input
  };
  architecture.resources = (architecture.resources || []).map((resource) => ({
    ...resource,
    support: resource.support || getCatalogEntry(resource.type)?.support || "raw-extension",
    management: {
      owner: resource.owner || resource.management?.owner || "terraform",
      generatedBy: resource.management?.generatedBy || "cloudbricks",
      locked: Boolean(resource.management?.locked)
    },
    provenance: resource.provenance || [{ source: "import", confidence: "unknown" }],
    opaque: resource.opaque || {},
    properties: resource.properties || {}
  }));
  architecture.relationships ||= [];
  architecture.flows ||= [];
  architecture.policies ||= [];
  architecture.observability ||= [];
  architecture.imports ||= [];
  architecture.history ||= [];
  return architecture;
}

export function summarizeArchitecture(architecture) {
  const counts = architecture.resources.reduce((acc, resource) => {
    acc[resource.support] = (acc[resource.support] || 0) + 1;
    acc[resource.type] = (acc[resource.type] || 0) + 1;
    return acc;
  }, {});
  return {
    resources: architecture.resources.length,
    relationships: architecture.relationships.length,
    flows: architecture.flows.length,
    semantic: counts.semantic || 0,
    schemaDriven: counts["schema-driven"] || 0,
    raw: counts["raw-extension"] || 0,
    owners: OWNERS.map((owner) => ({
      owner,
      count: architecture.resources.filter((resource) => resource.management.owner === owner).length
    }))
  };
}
