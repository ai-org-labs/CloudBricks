import { validateArchitecture } from "./diagnostics.js";

export const ROLES = {
  owner: ["edit", "review", "approve", "export", "admin"],
  architect: ["edit", "review", "export"],
  security: ["review", "approve-security"],
  sre: ["review", "approve-operational", "export"],
  viewer: ["review"]
};

export function can(role, action) {
  return Boolean(ROLES[role]?.includes(action));
}

export function createReviewSession(architecture, reviewers = []) {
  const diagnostics = validateArchitecture(architecture);
  return {
    id: `review-${Date.now().toString(36)}`,
    architectureRef: architecture.metadata?.name || "workspace",
    openedAt: new Date().toISOString(),
    reviewers,
    comments: diagnostics.map((item) => ({
      id: `comment-${item.id}`,
      severity: item.severity,
      resourceRefs: item.refs,
      body: `${item.title}: ${item.detail}`,
      status: item.severity === "info" ? "noted" : "open"
    })),
    approvals: []
  };
}

export function recordApproval(review, role, approver, scope) {
  const allowed = scope === "security" ? can(role, "approve-security") : scope === "operational" ? can(role, "approve-operational") : can(role, "approve");
  return {
    ...review,
    approvals: [
      ...review.approvals,
      {
        role,
        approver,
        scope,
        status: allowed ? "approved" : "rejected",
        decidedAt: new Date().toISOString(),
        reason: allowed ? "Role is authorized for this approval scope." : "Role lacks approval permission."
      }
    ]
  };
}

export function servicePackRegistry() {
  const packs = [
    "foundation",
    "network",
    "gke",
    "load-balancing",
    "serverless",
    "eventing",
    "security",
    "data",
    "analytics",
    "observability",
    "schema-driven",
    "raw-extension"
  ];
  return packs.map((name, index) => ({
    id: `pack-${name}`,
    name,
    version: "1.0.0",
    semanticPriority: index < 10 ? "first-class" : "fallback",
    signature: `sha256:${btoa(`${name}:1.0.0`).replace(/=+$/g, "")}`,
    compatibility: ["cloudbricks.dev/v1alpha1"],
    status: "trusted"
  }));
}

export function compatibilityReport(architecture) {
  const packs = servicePackRegistry();
  const diagnostics = validateArchitecture(architecture);
  const usedFamilies = new Set(architecture.resources.map((resource) => {
    if (resource.type.startsWith("schema.")) return "schema-driven";
    if (resource.type === "raw.extension") return "raw-extension";
    if (resource.type.includes("gke")) return "gke";
    if (resource.type.includes("loadBalancer")) return "load-balancing";
    if (resource.type.includes("cloudRun")) return "serverless";
    if (resource.type.includes("pubsub")) return "eventing";
    if (resource.type.includes("vpcServiceControl")) return "security";
    if (resource.type.includes("spanner")) return "data";
    if (resource.type.includes("bigQuery")) return "analytics";
    if (resource.type.includes("monitoring")) return "observability";
    if (resource.type.includes("vpc") || resource.type.includes("subnet") || resource.type.includes("firewall")) return "network";
    return "foundation";
  }));
  return {
    generatedAt: new Date().toISOString(),
    apiVersion: architecture.apiVersion,
    packs: packs.filter((pack) => usedFamilies.has(pack.name)),
    incompatible: [],
    diagnosticCounts: {
      critical: diagnostics.filter((item) => item.severity === "critical").length,
      error: diagnostics.filter((item) => item.severity === "error").length,
      warning: diagnostics.filter((item) => item.severity === "warning").length
    }
  };
}

export function operationalSloPack(architecture) {
  const monitored = architecture.resources.filter((resource) => ["gcp.cloudRun", "gcp.gkeCluster", "gcp.pubsubTopic", "gcp.workflows"].includes(resource.type));
  return {
    id: "ops-slo-pack",
    objectives: monitored.map((resource) => ({
      resourceRef: resource.id,
      availability: "99.9%",
      latency: resource.type === "gcp.pubsubTopic" ? "publish p95 < 500ms" : "request p95 < 800ms",
      alerting: ["error budget burn", "latency p95", "saturation", "quota"]
    })),
    reviewCadence: "weekly",
    incidentReview: "required for high severity incidents"
  };
}
