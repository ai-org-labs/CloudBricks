import { getCatalogEntry } from "./catalog.js";
import { validateArchitecture } from "./diagnostics.js";

function tfName(resource) {
  return resource.id.replace(/[^A-Za-z0-9_]/g, "_");
}

function terraformType(resource) {
  const map = {
    "gcp.project": "google_project",
    "gcp.vpc": "google_compute_network",
    "gcp.subnet": "google_compute_subnetwork",
    "gcp.vm": "google_compute_instance",
    "gcp.firewall": "google_compute_firewall",
    "gcp.serviceAccount": "google_service_account",
    "gcp.gkeCluster": "google_container_cluster",
    "gcp.loadBalancer": "google_compute_url_map",
    "gcp.cloudRun": "google_cloud_run_v2_service",
    "gcp.pubsubTopic": "google_pubsub_topic",
    "gcp.pubsubSubscription": "google_pubsub_subscription",
    "gcp.workflows": "google_workflows_workflow",
    "gcp.vpcServiceControl": "google_access_context_manager_service_perimeter",
    "gcp.vpcPeering": "google_compute_network_peering",
    "gcp.spanner": "google_spanner_instance",
    "gcp.bigQuery": "google_bigquery_dataset",
    "gcp.monitoringPack": "google_monitoring_dashboard"
  };
  return map[resource.type] || getCatalogEntry(resource.type)?.terraformType || resource.properties.target || "google_project_service";
}

function cleanProps(resource) {
  const props = { ...resource.properties };
  delete props.rawFields;
  delete props.body;
  return props;
}

export function generateTerraformJson(architecture) {
  const resource = {};
  const sourceMap = {};
  for (const item of architecture.resources) {
    const type = terraformType(item);
    resource[type] ||= {};
    resource[type][tfName(item)] = item.type === "raw.extension" && item.properties.target === "terraform"
      ? item.properties.body
      : { ...cleanProps(item), labels: { "cloudbricks_id": item.id } };
    sourceMap[`${type}.${tfName(item)}`] = item.id;
  }
  return {
    terraform: {
      required_version: ">= 1.7.0",
      required_providers: {
        google: { source: "hashicorp/google", version: "~> 6.0" }
      }
    },
    provider: { google: {} },
    resource,
    "x-cloudbricks-source-map": sourceMap
  };
}

export function generateTerraformHclPreview(architecture) {
  return Object.entries(generateTerraformJson(architecture).resource)
    .flatMap(([type, instances]) => Object.entries(instances).map(([name, props]) => {
      const body = Object.entries(props)
        .filter(([key]) => key !== "labels")
        .map(([key, value]) => `  ${key} = ${JSON.stringify(value)}`)
        .join("\n");
      return `resource "${type}" "${name}" {\n${body}\n}`;
    }))
    .join("\n\n");
}

function yamlValue(value, indent = 0) {
  const pad = " ".repeat(indent);
  if (Array.isArray(value)) {
    return value.map((item) => `${pad}- ${typeof item === "object" ? `\n${yamlValue(item, indent + 2)}` : item}`).join("\n");
  }
  if (value && typeof value === "object") {
    return Object.entries(value).map(([key, val]) => `${pad}${key}: ${typeof val === "object" ? `\n${yamlValue(val, indent + 2)}` : JSON.stringify(val)}`).join("\n");
  }
  return `${pad}${JSON.stringify(value)}`;
}

export function generateConfigConnectorYaml(architecture) {
  return architecture.resources
    .filter((resource) => (getCatalogEntry(resource.type)?.outputs || []).includes("configConnector"))
    .map((resource) => [
      "apiVersion: cloud.google.com/v1",
      `kind: ${terraformType(resource).replace(/^google_/, "").replace(/(^|_)([a-z])/g, (_, __, c) => c.toUpperCase())}`,
      "metadata:",
      `  name: ${resource.properties.name || resource.properties.projectId || resource.id}`,
      "  annotations:",
      `    cnrm.cloud.google.com/project-id: ${architecture.resources.find((item) => item.type === "gcp.project")?.properties.projectId || "demo-project"}`,
      "spec:",
      yamlValue(cleanProps(resource), 2)
    ].join("\n"))
    .join("\n---\n");
}

export function generateKubernetesManifest(architecture) {
  const workloads = architecture.resources.filter((resource) => resource.type === "gcp.gkeCluster" || resource.type === "gcp.loadBalancer");
  return workloads.map((resource) => {
    if (resource.type === "gcp.gkeCluster") {
      return [
        "apiVersion: gateway.networking.k8s.io/v1",
        "kind: Gateway",
        "metadata:",
        `  name: ${resource.properties.name}-gateway`,
        "spec:",
        "  gatewayClassName: gke-l7-global-external-managed",
        "  listeners:",
        "    - name: https",
        "      protocol: HTTPS",
        "      port: 443"
      ].join("\n");
    }
    return [
      "apiVersion: v1",
      "kind: Service",
      "metadata:",
      `  name: ${resource.properties.name}`,
      "spec:",
      "  type: LoadBalancer",
      "  ports:",
      "    - port: 443",
      "      targetPort: 8080"
    ].join("\n");
  }).join("\n---\n");
}

export function generateWorkflowsYaml(architecture) {
  return architecture.resources
    .filter((resource) => resource.type === "gcp.workflows")
    .map((resource) => {
      const steps = resource.properties.steps?.length ? resource.properties.steps : [{ call: "sys.log", args: { text: "CloudBricks workflow" } }];
      return `main:\n  steps:\n${steps.map((step, index) => `    - step_${index + 1}:\n        call: ${step.call}\n        args:\n${yamlValue(step.args || {}, 10)}`).join("\n")}`;
    })
    .join("\n---\n");
}

export function generateMonitoringJson(architecture) {
  const packs = architecture.resources.filter((resource) => resource.type === "gcp.monitoringPack");
  return {
    dashboards: packs.map((pack) => ({
      displayName: pack.properties.name,
      targetRefs: pack.properties.targetRefs || [],
      widgets: ["latency", "error-rate", "request-count", "saturation"]
    })),
    alertPolicies: packs.flatMap((pack) => (pack.properties.alerts || []).map((alert) => ({ displayName: `${pack.properties.name}: ${alert}`, severity: "warning" }))),
    slos: packs.map((pack) => ({ targetRefs: pack.properties.targetRefs || [], goal: pack.properties.slo || "99.9" }))
  };
}

export function generateApiJson(architecture) {
  return {
    requests: architecture.resources
      .filter((resource) => (getCatalogEntry(resource.type)?.outputs || []).includes("apiJson") || resource.type === "raw.extension")
      .map((resource) => ({
        cloudbricksId: resource.id,
        method: "upsert",
        api: resource.type,
        body: resource.type === "raw.extension" ? resource.properties.body : cleanProps(resource)
      }))
  };
}

export function generateGo(architecture) {
  const names = architecture.resources.map((resource) => `\t// ${resource.id}: ${resource.type}`).join("\n");
  return `package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"CloudBricks generated Google Cloud operation plan\")\n${names}\n}\n`;
}

export function generateSql(architecture) {
  return architecture.resources
    .filter((resource) => resource.type === "gcp.spanner" || resource.type === "gcp.bigQuery")
    .flatMap((resource) => resource.properties.ddl || (resource.properties.tables || []).map((table) => `CREATE TABLE ${table.tableId} (...);`))
    .join("\n");
}

export function generateAll(architecture) {
  const diagnostics = validateArchitecture(architecture);
  return {
    diagnostics,
    terraformJson: generateTerraformJson(architecture),
    terraformHcl: generateTerraformHclPreview(architecture),
    configConnectorYaml: generateConfigConnectorYaml(architecture),
    kubernetesManifest: generateKubernetesManifest(architecture),
    workflowsYaml: generateWorkflowsYaml(architecture),
    monitoringJson: generateMonitoringJson(architecture),
    apiJson: generateApiJson(architecture),
    go: generateGo(architecture),
    sql: generateSql(architecture)
  };
}
