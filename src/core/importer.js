import { cloneArchitecture, createResource, normalizeArchitecture } from "./ir.js";

export function importCloudAssets(records) {
  const resources = records.map((record) => createResource(record.type || "raw.extension", {
    id: record.id,
    owner: record.owner || "external",
    properties: record.properties || { name: record.name },
    provenance: [{ source: record.source || "cloud-asset-inventory", confidence: record.confidence || "observed" }],
    opaque: record.opaque || {}
  }));
  return normalizeArchitecture({
    metadata: { name: "imported-environment" },
    resources,
    imports: [{ source: "cloud-asset-inventory", count: records.length, importedAt: new Date().toISOString() }]
  });
}

export function diffArchitectures(desired, observed) {
  const desiredMap = new Map(desired.resources.map((resource) => [resource.id, resource]));
  const observedMap = new Map(observed.resources.map((resource) => [resource.id, resource]));
  const changes = [];
  for (const [id, resource] of desiredMap) {
    if (!observedMap.has(id)) {
      changes.push({ type: "create", id, severity: "info", detail: `${id} exists in design only.` });
      continue;
    }
    const observedResource = observedMap.get(id);
    const desiredProps = JSON.stringify(resource.properties);
    const observedProps = JSON.stringify(observedResource.properties);
    if (desiredProps !== observedProps) {
      changes.push({ type: "drift", id, severity: "warning", detail: `${id} properties differ between design and observed environment.` });
    }
    if (resource.management?.owner !== observedResource.management?.owner) {
      changes.push({ type: "ownership", id, severity: "critical", detail: `${id} owner changed from ${resource.management?.owner} to ${observedResource.management?.owner}.` });
    }
  }
  for (const [id] of observedMap) {
    if (!desiredMap.has(id)) {
      changes.push({ type: "import-only", id, severity: "warning", detail: `${id} exists in observed environment only.` });
    }
  }
  return changes;
}

export function simulateObservedEnvironment(architecture) {
  const observed = cloneArchitecture(architecture);
  observed.metadata.name = `${architecture.metadata.name}-observed`;
  if (observed.resources[0]) {
    observed.resources[0].provenance = [{ source: "cloud-asset-inventory", confidence: "observed" }];
  }
  const firewall = observed.resources.find((resource) => resource.type === "gcp.firewall");
  if (firewall) firewall.properties.sourceRanges = ["0.0.0.0/0"];
  observed.resources.push(createResource("schema.google_secret_manager_secret", {
    id: "import-only-secret",
    owner: "external",
    properties: { name: "manual-secret", rawFields: { replication: "automatic" } },
    provenance: [{ source: "cloud-asset-inventory", confidence: "observed" }]
  }));
  return observed;
}
