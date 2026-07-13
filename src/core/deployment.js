import { generateTerraformJson } from "./generators.js";
import { validateArchitecture } from "./diagnostics.js";

export async function stableHash(value) {
  const text = typeof value === "string" ? value : JSON.stringify(value);
  if (globalThis.crypto?.subtle) {
    const bytes = new TextEncoder().encode(text);
    const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = Math.imul(31, hash) + text.charCodeAt(i) | 0;
  return `fallback-${Math.abs(hash).toString(16)}`;
}

export async function createPlanPreview(architecture, drift = []) {
  const diagnostics = validateArchitecture(architecture);
  const terraformJson = generateTerraformJson(architecture);
  const destructive = architecture.history.filter((item) => item.destructive).map((item) => item.resourceId);
  const plan = {
    createdAt: new Date().toISOString(),
    resourceCount: architecture.resources.length,
    diagnosticSummary: {
      critical: diagnostics.filter((item) => item.severity === "critical").length,
      error: diagnostics.filter((item) => item.severity === "error").length,
      warning: diagnostics.filter((item) => item.severity === "warning").length
    },
    changes: [
      ...architecture.resources.map((resource) => ({ action: "upsert", id: resource.id, owner: resource.management.owner })),
      ...destructive.map((id) => ({ action: "delete", id, requiresApproval: true })),
      ...drift
    ],
    terraformJson
  };
  return { ...plan, hash: await stableHash(plan) };
}

export async function approvePlan(plan, approver = "local-operator") {
  if (plan.diagnosticSummary.critical > 0 || plan.diagnosticSummary.error > 0) {
    return {
      approved: false,
      reason: "Critical or error diagnostics block approval.",
      planHash: plan.hash,
      approver,
      approvedAt: null
    };
  }
  return {
    approved: true,
    reason: "Approved for simulated apply only. Real production apply remains outside P0/P1 safety boundary.",
    planHash: plan.hash,
    approver,
    approvedAt: new Date().toISOString()
  };
}

export function simulateApply(plan, approval) {
  if (!approval?.approved || approval.planHash !== plan.hash) {
    return { ok: false, status: "blocked", detail: "Apply is blocked until the exact plan hash is approved." };
  }
  return {
    ok: true,
    status: "simulated",
    appliedAt: new Date().toISOString(),
    detail: "No Google Cloud resources were changed. This is a local safety simulation."
  };
}
