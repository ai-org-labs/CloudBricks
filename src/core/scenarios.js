import { addFlow, addRelationship, addResource, createArchitecture, updateResource } from "./ir.js";

function add(arch, type, id, properties = {}, extra = {}) {
  return addResource(arch, type, { id, properties, ...extra });
}

export function p0VmReachabilityScenario() {
  let arch = createArchitecture("p0-vm-reachability");
  arch = add(arch, "gcp.project", "project-demo", { projectId: "demo-project" });
  arch = add(arch, "gcp.vpc", "vpc-main", { name: "main-vpc" });
  arch = add(arch, "gcp.subnet", "subnet-app", { name: "app", cidr: "10.20.0.0/24", region: "us-central1" });
  arch = add(arch, "gcp.vm", "vm-frontend", { name: "frontend", tags: ["frontend"], internalIp: "10.20.0.10" });
  arch = add(arch, "gcp.vm", "vm-backend", { name: "backend", tags: ["backend"], internalIp: "10.20.0.20" });
  arch = add(arch, "gcp.firewall", "fw-app", { name: "allow-8080", sourceRanges: ["10.20.0.0/24"], ports: ["8080"], targetTags: ["backend"] });
  arch = addRelationship(arch, { type: "contains", from: "project-demo", to: "vpc-main" });
  arch = addRelationship(arch, { type: "contains", from: "vpc-main", to: "subnet-app" });
  arch = addRelationship(arch, { type: "contains", from: "subnet-app", to: "vm-frontend" });
  arch = addRelationship(arch, { type: "contains", from: "subnet-app", to: "vm-backend" });
  arch = addFlow(arch, { type: "traffic", from: "vm-frontend", to: "vm-backend", protocol: "tcp", port: 8080 });
  return arch;
}

export function externalLbCloudRunScenario() {
  let arch = createArchitecture("external-lb-cloud-run");
  arch = add(arch, "gcp.project", "project-demo", { projectId: "demo-project", apis: ["run.googleapis.com", "compute.googleapis.com"] });
  arch = add(arch, "gcp.loadBalancer", "lb-public", { name: "public-api", scheme: "EXTERNAL", kind: "XLB", protocol: "HTTPS" });
  arch = add(arch, "gcp.cloudRun", "run-api", { name: "orders-api", ingress: "internal-and-cloud-load-balancing" });
  arch = add(arch, "gcp.serviceAccount", "sa-run", { accountId: "run-orders" });
  arch = addRelationship(arch, { type: "contains", from: "project-demo", to: "run-api" });
  arch = addRelationship(arch, { type: "references", from: "lb-public", to: "run-api", properties: { backend: "serverless-neg" } });
  arch = addRelationship(arch, { type: "iamGrant", from: "sa-run", to: "run-api", properties: { role: "roles/run.invoker" } });
  return arch;
}

export function eventWorkflowScenario({ missingDlq = true } = {}) {
  let arch = createArchitecture("pubsub-workflows");
  arch = add(arch, "gcp.cloudRun", "run-producer", { name: "producer" });
  arch = add(arch, "gcp.pubsubTopic", "topic-events", { name: "events" });
  arch = add(arch, "gcp.pubsubSubscription", "sub-events", { name: "events-worker", topicRef: "topic-events", deadLetterTopic: missingDlq ? "" : "topic-dlq" });
  arch = add(arch, "gcp.workflows", "wf-handler", { name: "handle-event", steps: [{ call: "googleapis.pubsub.v1.projects.topics.publish" }] });
  if (!missingDlq) arch = add(arch, "gcp.pubsubTopic", "topic-dlq", { name: "events-dlq" });
  arch = addFlow(arch, { type: "data", from: "run-producer", to: "topic-events", action: "publish" });
  arch = addFlow(arch, { type: "data", from: "topic-events", to: "sub-events", action: "subscribe" });
  arch = addFlow(arch, { type: "control", from: "sub-events", to: "wf-handler", action: "trigger" });
  return arch;
}

export function vpcScScenario() {
  let arch = createArchitecture("vpc-sc-dry-run");
  arch = add(arch, "gcp.vpcServiceControl", "perimeter-data", { name: "data-perimeter", mode: "dry-run", protectedServices: ["bigquery.googleapis.com", "spanner.googleapis.com"] });
  arch = add(arch, "gcp.bigQuery", "bq-analytics", { datasetId: "analytics" });
  arch = add(arch, "gcp.spanner", "spanner-orders", { instanceId: "orders", databaseId: "orders" });
  arch = add(arch, "gcp.workflows", "wf-external", { name: "external-flow" });
  arch = addRelationship(arch, { type: "contains", from: "perimeter-data", to: "bq-analytics" });
  arch = addRelationship(arch, { type: "contains", from: "perimeter-data", to: "spanner-orders" });
  arch = addFlow(arch, { type: "data", from: "wf-external", to: "bq-analytics", action: "read", properties: { crossesBoundary: true } });
  return arch;
}

export function peeringScenario() {
  let arch = createArchitecture("vpc-peering-non-transitive");
  arch = add(arch, "gcp.vpc", "vpc-a", { name: "a" });
  arch = add(arch, "gcp.vpc", "vpc-b", { name: "b" });
  arch = add(arch, "gcp.vpc", "vpc-c", { name: "c" });
  arch = add(arch, "gcp.vpcPeering", "peer-a-b", { name: "a-b", localNetworkRef: "vpc-a", peerNetworkRef: "vpc-b" });
  arch = add(arch, "gcp.vpcPeering", "peer-a-c", { name: "a-c", localNetworkRef: "vpc-a", peerNetworkRef: "vpc-c" });
  arch = addRelationship(arch, { type: "peering", from: "vpc-a", to: "vpc-b" });
  arch = addRelationship(arch, { type: "peering", from: "vpc-a", to: "vpc-c" });
  arch = addFlow(arch, { type: "traffic", from: "vpc-b", to: "vpc-c", protocol: "tcp", port: 443 });
  return arch;
}

export function fullShowcaseScenario() {
  let arch = externalLbCloudRunScenario();
  arch.metadata.name = "cloudbricks-full-showcase";
  const event = eventWorkflowScenario({ missingDlq: false });
  for (const resource of event.resources) {
    if (!arch.resources.some((item) => item.id === resource.id)) arch.resources.push(resource);
  }
  arch.flows.push(...event.flows);
  arch = add(arch, "gcp.gkeCluster", "gke-platform", { name: "platform", gatewayApi: true }, { owner: "config-connector" });
  arch = add(arch, "gcp.bigQuery", "bq-analytics", { datasetId: "analytics" });
  arch = add(arch, "gcp.spanner", "spanner-orders", { instanceId: "orders", databaseId: "orders" });
  arch = add(arch, "gcp.monitoringPack", "mon-service", { name: "service-health", targetRefs: ["run-api", "gke-platform", "topic-events"] });
  arch = add(arch, "schema.google_storage_bucket", "schema-bucket", { name: "raw-landing", location: "US", rawFields: { uniform_bucket_level_access: true } });
  arch = add(arch, "raw.extension", "raw-preview", { name: "preview-feature", target: "apiJson", body: { alphaField: true } });
  arch = addRelationship(arch, { type: "observes", from: "mon-service", to: "run-api" });
  arch = addRelationship(arch, { type: "observes", from: "mon-service", to: "gke-platform" });
  arch = addFlow(arch, { type: "data", from: "spanner-orders", to: "bq-analytics", action: "export" });
  return updateResource(arch, "lb-public", { properties: { kind: "EXTERNAL_MANAGED", scheme: "EXTERNAL", protocol: "HTTPS" } });
}

export const ACCEPTANCE_SCENARIOS = [
  { id: "AC-001", label: "VM reachability", load: p0VmReachabilityScenario },
  { id: "AC-002", label: "External LB to Cloud Run", load: externalLbCloudRunScenario },
  { id: "AC-004", label: "Pub/Sub event workflow", load: eventWorkflowScenario },
  { id: "AC-005", label: "VPC-SC dry-run", load: vpcScScenario },
  { id: "AC-006", label: "VPC peering non-transitive", load: peeringScenario },
  { id: "AC-009", label: "Schema and raw coverage", load: fullShowcaseScenario }
];
