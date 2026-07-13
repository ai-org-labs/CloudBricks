export const SUPPORT_LEVELS = {
  SEMANTIC: "semantic",
  SCHEMA: "schema-driven",
  RAW: "raw-extension"
};

export const OWNERS = [
  "terraform",
  "config-connector",
  "kubernetes-controller",
  "google-managed",
  "direct-api",
  "external"
];

const semanticServices = [
  {
    type: "gcp.project",
    label: "Project",
    family: "foundation",
    stage: "P0",
    outputs: ["terraform", "configConnector", "apiJson", "go"],
    required: ["projectId"],
    explanation: "Administrative scope that contains Google Cloud resources. APIs, IAM, billing, and asset import attach here.",
    defaults: { projectId: "cloudbricks-demo", billingAccount: "", apis: ["compute.googleapis.com"] }
  },
  {
    type: "gcp.vpc",
    label: "VPC",
    family: "network",
    stage: "P0",
    outputs: ["terraform", "configConnector"],
    required: ["name"],
    explanation: "A global private network that contains subnetworks, routes, peering, and firewall policy.",
    defaults: { name: "app-vpc", autoCreateSubnetworks: false }
  },
  {
    type: "gcp.subnet",
    label: "Subnet",
    family: "network",
    stage: "P0",
    outputs: ["terraform", "configConnector"],
    required: ["name", "region", "cidr"],
    explanation: "A regional IP range inside a VPC. CIDR overlap is a common early design error.",
    defaults: { name: "app-subnet", region: "us-central1", cidr: "10.10.0.0/24", privateGoogleAccess: true }
  },
  {
    type: "gcp.vm",
    label: "Compute VM",
    family: "compute",
    stage: "P0",
    outputs: ["terraform", "configConnector", "go"],
    required: ["name", "zone", "machineType"],
    explanation: "A Compute Engine instance. It needs subnet placement, service account choice, and firewall reachability.",
    defaults: { name: "app-vm", zone: "us-central1-a", machineType: "e2-micro", tags: ["app"] }
  },
  {
    type: "gcp.firewall",
    label: "Firewall Rule",
    family: "network",
    stage: "P0",
    outputs: ["terraform", "configConnector"],
    required: ["name", "protocol", "ports"],
    explanation: "Firewall rules decide allowed traffic. Public source ranges and broad ports are risk signals.",
    defaults: { name: "allow-app", direction: "INGRESS", sourceRanges: ["10.10.0.0/24"], protocol: "tcp", ports: ["8080"], targetTags: ["app"] }
  },
  {
    type: "gcp.serviceAccount",
    label: "Service Account",
    family: "iam",
    stage: "P0",
    outputs: ["terraform", "configConnector", "go"],
    required: ["accountId"],
    explanation: "Runtime identity for workloads, not a key. Prefer short-lived impersonation and least privilege.",
    defaults: { accountId: "app-runtime", roles: ["roles/logging.logWriter"] }
  },
  {
    type: "gcp.gkeCluster",
    label: "GKE Cluster",
    family: "gke",
    stage: "P1",
    outputs: ["terraform", "configConnector", "kubernetes"],
    required: ["name", "location"],
    explanation: "GKE has infrastructure and workload planes. Controller-owned resources should not be double-managed.",
    defaults: { name: "platform-gke", location: "us-central1", gatewayApi: true, privateCluster: true }
  },
  {
    type: "gcp.loadBalancer",
    label: "Load Balancer",
    family: "load-balancing",
    stage: "P1",
    outputs: ["terraform", "configConnector", "kubernetes"],
    required: ["name", "scheme", "kind"],
    explanation: "User labels like ILB/XLB normalize to official Google Cloud load balancer families.",
    defaults: { name: "external-https", scheme: "EXTERNAL", kind: "EXTERNAL_MANAGED", protocol: "HTTPS", certificate: "managed" }
  },
  {
    type: "gcp.cloudRun",
    label: "Cloud Run",
    family: "serverless",
    stage: "P1",
    outputs: ["terraform", "configConnector", "apiJson", "go"],
    required: ["name", "region", "image"],
    explanation: "Serverless service with revisions, ingress, IAM, service identity, and load balancer backends.",
    defaults: { name: "api-service", region: "us-central1", image: "us-docker.pkg.dev/cloudrun/container/hello", ingress: "internal-and-cloud-load-balancing" }
  },
  {
    type: "gcp.pubsubTopic",
    label: "Pub/Sub Topic",
    family: "eventing",
    stage: "P1",
    outputs: ["terraform", "configConnector", "apiJson", "go"],
    required: ["name"],
    explanation: "A durable event channel. Schema, retry, subscription, DLQ, and publisher identity should be explicit.",
    defaults: { name: "events", schema: "json" }
  },
  {
    type: "gcp.pubsubSubscription",
    label: "Pub/Sub Subscription",
    family: "eventing",
    stage: "P1",
    outputs: ["terraform", "configConnector", "apiJson", "go"],
    required: ["name", "topicRef"],
    explanation: "A subscription delivers messages and should define retry, ack deadline, push auth, and dead-letter behavior.",
    defaults: { name: "events-worker", topicRef: "topic-events", ackDeadlineSeconds: 30, deadLetterTopic: "" }
  },
  {
    type: "gcp.workflows",
    label: "Workflows",
    family: "control-flow",
    stage: "P1",
    outputs: ["terraform", "workflowsYaml", "apiJson", "go"],
    required: ["name", "region"],
    explanation: "A control-flow resource for ordered steps, branching, retry, and Google APIs connector calls.",
    defaults: { name: "orchestrate-order", region: "us-central1", steps: [{ call: "http.get", args: { url: "https://example.com" } }] }
  },
  {
    type: "gcp.vpcServiceControl",
    label: "VPC Service Controls",
    family: "security",
    stage: "P1",
    outputs: ["terraform", "configConnector", "apiJson"],
    required: ["name", "protectedServices"],
    explanation: "A policy boundary around supported services. Dry-run mode is the safe first deployment path.",
    defaults: { name: "data-perimeter", mode: "dry-run", protectedServices: ["bigquery.googleapis.com", "spanner.googleapis.com"], ingress: [], egress: [] }
  },
  {
    type: "gcp.vpcPeering",
    label: "VPC Peering",
    family: "network",
    stage: "P1",
    outputs: ["terraform", "configConnector", "apiJson"],
    required: ["name", "localNetworkRef", "peerNetworkRef"],
    explanation: "Peering connects two VPCs, but routes are not transitive through a third VPC.",
    defaults: { name: "peer-a-b", importCustomRoutes: false, exportCustomRoutes: false }
  },
  {
    type: "gcp.spanner",
    label: "Spanner",
    family: "data",
    stage: "P1",
    outputs: ["terraform", "apiJson", "go", "sql"],
    required: ["instanceId", "databaseId"],
    explanation: "Globally scalable relational data. Instance, database, schema, IAM, and data flows are separate concerns.",
    defaults: { instanceId: "orders-spanner", databaseId: "orders", processingUnits: 100, ddl: ["CREATE TABLE Orders (Id STRING(36) NOT NULL) PRIMARY KEY (Id)"] }
  },
  {
    type: "gcp.bigQuery",
    label: "BigQuery",
    family: "analytics",
    stage: "P1",
    outputs: ["terraform", "apiJson", "go", "sql"],
    required: ["datasetId"],
    explanation: "Analytics storage with datasets, tables, views, routines, locations, and IAM policy.",
    defaults: { datasetId: "analytics", location: "US", tables: [{ tableId: "events", schema: [{ name: "id", type: "STRING" }] }] }
  },
  {
    type: "gcp.monitoringPack",
    label: "Monitoring Pack",
    family: "observability",
    stage: "P1",
    outputs: ["terraform", "monitoringJson", "apiJson"],
    required: ["name", "targetRefs"],
    explanation: "Attaches dashboards, alerts, SLOs, log-based metrics, and observes relationships to services.",
    defaults: { name: "service-health", targetRefs: [], alerts: ["5xx rate", "latency p95"], slo: "99.9" }
  }
];

const schemaDrivenServices = [
  "google_storage_bucket",
  "google_sql_database_instance",
  "google_redis_instance",
  "google_secret_manager_secret",
  "google_artifact_registry_repository",
  "google_cloud_scheduler_job",
  "google_eventarc_trigger",
  "google_dataflow_job",
  "google_dataproc_cluster",
  "google_cloudfunctions2_function"
].map((terraformType) => ({
  type: `schema.${terraformType}`,
  terraformType,
  label: terraformType.replace(/^google_/, "").replaceAll("_", " "),
  family: "schema-driven",
  stage: "P1-P3",
  support: SUPPORT_LEVELS.SCHEMA,
  outputs: ["terraform", "apiJson"],
  required: ["name"],
  explanation: "Generated from provider/discovery schema. Unknown fields are preserved and unsupported targets are diagnosed.",
  defaults: { name: terraformType.replace(/^google_/, "demo_"), rawFields: {} }
}));

export const RAW_EXTENSION = {
  type: "raw.extension",
  label: "Raw Extension",
  family: "extension",
  stage: "P1-P3",
  support: SUPPORT_LEVELS.RAW,
  outputs: ["terraform", "apiJson", "yaml", "goSnippet"],
  required: ["name", "target"],
  explanation: "Opaque Terraform/API/YAML/Go fragment retained so unsupported fields are never silently dropped.",
  defaults: { name: "opaque-resource", target: "terraform", body: { resource: {} } }
};

export const CATALOG = [
  ...semanticServices.map((service) => ({ support: SUPPORT_LEVELS.SEMANTIC, ...service })),
  ...schemaDrivenServices,
  RAW_EXTENSION
];

export function getCatalogEntry(type) {
  return CATALOG.find((entry) => entry.type === type);
}

export function searchCatalog(query = "") {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return CATALOG;
  return CATALOG.filter((entry) =>
    [entry.type, entry.label, entry.family, entry.terraformType, entry.explanation]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(normalized)
  );
}

export function requiredSemanticTypes() {
  return semanticServices.map((service) => service.type);
}
