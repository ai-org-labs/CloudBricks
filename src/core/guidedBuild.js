import { addFlow, addRelationship, addResource, createArchitecture } from "./ir.js";

export const GUIDED_BUILD_PLANS = [
  {
    id: "web-api-gke",
    intentExamples: ["webapi", "web api", "api", "公開api", "webサービス"],
    title: "Web APIをGKEで作る",
    plainGoal: "外からHTTPSでアクセスできるAPIを、Google Cloud上に段階的に組み立てます。",
    steps: [
      {
        id: "project",
        title: "Projectを置く",
        why: "Google Cloudの作業場所です。API、権限、課金、リソースがここにまとまります。",
        apply: (arch) => addResource(arch, "gcp.project", {
          id: "project-webapi",
          properties: {
            projectId: "webapi-demo",
            apis: ["compute.googleapis.com", "container.googleapis.com", "run.googleapis.com", "monitoring.googleapis.com"]
          },
          position: { x: 80, y: 80 }
        })
      },
      {
        id: "network",
        title: "VPCを置く",
        why: "APIやクラスタが通信する専用ネットワークです。",
        apply: (arch) => addRelationship(addResource(arch, "gcp.vpc", {
          id: "vpc-webapi",
          properties: { name: "webapi-vpc", autoCreateSubnetworks: false },
          position: { x: 260, y: 80 }
        }), { type: "contains", from: "project-webapi", to: "vpc-webapi" })
      },
      {
        id: "subnet",
        title: "Subnetを置く",
        why: "GKEやバックエンドが使うIPアドレス範囲です。リージョンもここで決まります。",
        apply: (arch) => addRelationship(addResource(arch, "gcp.subnet", {
          id: "subnet-webapi",
          properties: { name: "webapi-subnet", region: "us-central1", cidr: "10.30.0.0/24", privateGoogleAccess: true },
          position: { x: 460, y: 80 }
        }), { type: "contains", from: "vpc-webapi", to: "subnet-webapi" })
      },
      {
        id: "gke",
        title: "GKEクラスタを置く",
        why: "Web APIのコンテナを動かす場所です。Gateway APIで入口とも接続できます。",
        apply: (arch) => addRelationship(addResource(arch, "gcp.gkeCluster", {
          id: "gke-webapi",
          owner: "config-connector",
          properties: { name: "webapi-gke", location: "us-central1", gatewayApi: true, privateCluster: true },
          position: { x: 660, y: 80 }
        }), { type: "contains", from: "subnet-webapi", to: "gke-webapi" })
      },
      {
        id: "identity",
        title: "Service Accountを置く",
        why: "APIがGoogle Cloudを使うための身分証です。強い権限を持たせすぎないようにします。",
        apply: (arch) => addRelationship(addResource(arch, "gcp.serviceAccount", {
          id: "sa-webapi",
          properties: { accountId: "webapi-runtime", roles: ["roles/logging.logWriter", "roles/monitoring.metricWriter"] },
          position: { x: 80, y: 260 }
        }), { type: "iamGrant", from: "sa-webapi", to: "gke-webapi", properties: { role: "roles/container.developer" } })
      },
      {
        id: "load-balancer",
        title: "HTTPS入口を置く",
        why: "外部ユーザーからのHTTPSリクエストをGKEへ届ける入口です。",
        apply: (arch) => addRelationship(addResource(arch, "gcp.loadBalancer", {
          id: "lb-webapi",
          properties: { name: "webapi-https", scheme: "EXTERNAL", kind: "EXTERNAL_MANAGED", protocol: "HTTPS", certificate: "managed" },
          position: { x: 260, y: 260 }
        }), { type: "references", from: "lb-webapi", to: "gke-webapi", properties: { backend: "gke-gateway" } })
      },
      {
        id: "api-runtime",
        title: "APIサービスを置く",
        why: "実際にリクエストを処理するアプリ本体です。ここではCloud Run互換のAPIサービスとしてモデル化します。",
        apply: (arch) => addFlow(addRelationship(addResource(arch, "gcp.cloudRun", {
          id: "run-webapi",
          properties: { name: "webapi-service", region: "us-central1", image: "us-docker.pkg.dev/cloudrun/container/hello", ingress: "internal-and-cloud-load-balancing" },
          position: { x: 460, y: 260 }
        }), { type: "references", from: "gke-webapi", to: "run-webapi", properties: { workload: "api-container" } }), {
          type: "traffic",
          from: "lb-webapi",
          to: "run-webapi",
          protocol: "https",
          port: 443,
          action: "request"
        })
      },
      {
        id: "firewall",
        title: "通信ルールを置く",
        why: "必要な通信だけを通します。広すぎる公開設定は診断で止めます。",
        apply: (arch) => addResource(arch, "gcp.firewall", {
          id: "fw-webapi",
          properties: { name: "allow-webapi-health", direction: "INGRESS", sourceRanges: ["35.191.0.0/16", "130.211.0.0/22"], protocol: "tcp", ports: ["443", "8080"], targetTags: ["webapi"] },
          position: { x: 660, y: 260 }
        })
      },
      {
        id: "monitoring",
        title: "監視を付ける",
        why: "作った後に見るべき指標、アラート、SLOをセットにします。",
        apply: (arch) => addRelationship(addResource(arch, "gcp.monitoringPack", {
          id: "mon-webapi",
          properties: { name: "webapi-health", targetRefs: ["gke-webapi", "run-webapi", "lb-webapi"], alerts: ["5xx rate", "latency p95", "uptime"], slo: "99.9" },
          position: { x: 860, y: 260 }
        }), { type: "observes", from: "mon-webapi", to: "run-webapi" })
      }
    ]
  }
];

export function createEmptyGuidedArchitecture(name = "guided-webapi") {
  return createArchitecture(name);
}

export function findGuidedPlan(input = "") {
  const normalized = input.toLowerCase().replace(/\s+/g, "");
  return GUIDED_BUILD_PLANS.find((plan) => plan.intentExamples.some((example) => normalized.includes(example.replace(/\s+/g, "")))) || GUIDED_BUILD_PLANS[0];
}

export function completedGuidedSteps(architecture, plan) {
  const ids = new Set(architecture.resources.map((resource) => resource.id));
  return plan.steps.filter((step) => {
    if (step.id === "network") return ids.has("vpc-webapi");
    if (step.id === "subnet") return ids.has("subnet-webapi");
    if (step.id === "api-runtime") return ids.has("run-webapi");
    return ids.has(`${step.id === "load-balancer" ? "lb" : step.id === "identity" ? "sa" : step.id === "monitoring" ? "mon" : step.id === "firewall" ? "fw" : step.id}-webapi`);
  });
}

export function nextGuidedStep(architecture, plan) {
  const done = new Set(completedGuidedSteps(architecture, plan).map((step) => step.id));
  return plan.steps.find((step) => !done.has(step.id)) || null;
}

export function applyNextGuidedStep(architecture, plan) {
  const next = nextGuidedStep(architecture, plan);
  return next ? next.apply(architecture) : architecture;
}
