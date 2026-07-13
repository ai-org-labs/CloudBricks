import { CATALOG, searchCatalog } from "./core/catalog.js";
import { addFlow, addRelationship, addResource, createArchitecture, removeResource, summarizeArchitecture, updateResource } from "./core/ir.js";
import { ACCEPTANCE_SCENARIOS, fullShowcaseScenario, p0VmReachabilityScenario } from "./core/scenarios.js";
import { generationSupportMatrix, validateArchitecture, wellArchitectedReview } from "./core/diagnostics.js";
import { generateAll } from "./core/generators.js";
import { diffArchitectures, simulateObservedEnvironment } from "./core/importer.js";
import { approvePlan, createPlanPreview, simulateApply } from "./core/deployment.js";
import { architectureToArchmapSource, renderArchmapSvg } from "./core/archmapAdapter.js?v=20260713-archmap-fit";
import { compatibilityReport, createReviewSession, operationalSloPack, recordApproval, servicePackRegistry } from "./core/enterprise.js";
import { BEGINNER_PATHS, beginnerExplanation, nextBeginnerActions } from "./core/beginnerGuide.js";
import { attachPanZoom, createDiagramTags, parse, render as renderArchmap } from "../vendor/archmap/archmap.js?v=20260713-archmap-fit";
import { applyNextGuidedStep, completedGuidedSteps, createEmptyGuidedArchitecture, findGuidedPlan, GUIDED_BUILD_PLANS, nextGuidedStep } from "./core/guidedBuild.js";

const STORAGE_KEY = "cloudbricks.architecture.v1";
const views = [
  { id: "workspace", label: "Workspace" },
  { id: "graph", label: "Graph" },
  { id: "network", label: "Network" },
  { id: "security", label: "Security/IAM" },
  { id: "data", label: "Data Flow" },
  { id: "control", label: "Control Flow" },
  { id: "observability", label: "Observability" },
  { id: "code", label: "Code/Deploy" }
];

const state = {
  architecture: loadArchitecture(),
  activeView: "workspace",
  selectedResourceId: null,
  catalogQuery: "",
  guidedIntent: "webapiをつくりたい",
  guidedPlanId: "web-api-gke",
  mobilePane: "main",
  beginnerMode: localStorage.getItem("cloudbricks.beginnerMode") !== "off",
  generated: null,
  drift: [],
  plan: null,
  approval: null,
  applyResult: null,
  review: null
};

function loadArchitecture() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
  return p0VmReachabilityScenario();
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.architecture));
}

function severityClass(severity) {
  return `severity severity-${severity}`;
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2).toLowerCase(), value);
    else node.setAttribute(key, value);
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child == null) continue;
    node.append(child.nodeType ? child : document.createTextNode(child));
  }
  return node;
}

function render() {
  const app = document.querySelector("#app");
  const diagnostics = validateArchitecture(state.architecture);
  const summary = summarizeArchitecture(state.architecture);
  app.replaceChildren(
    el("header", { class: "topbar" }, [
      el("div", { class: "brand" }, [
        el("div", { class: "mark", text: "CB" }),
        el("div", {}, [
          el("h1", { text: "CloudBricks" }),
          el("p", { text: "Google Cloud learning architecture IDE" })
        ])
      ]),
      el("div", { class: "top-actions" }, [
        button(state.beginnerMode ? "Beginner on" : "Beginner off", () => {
          state.beginnerMode = !state.beginnerMode;
          localStorage.setItem("cloudbricks.beginnerMode", state.beginnerMode ? "on" : "off");
          render();
        }, state.beginnerMode ? "button primary" : "button"),
        button("Start empty", () => {
          state.architecture = createEmptyGuidedArchitecture();
          state.selectedResourceId = null;
          state.guidedPlanId = "web-api-gke";
          save();
          render();
        }),
        button("Full showcase", () => setArchitecture(fullShowcaseScenario())),
        button("Reset P0", () => setArchitecture(p0VmReachabilityScenario())),
        button("Export IR", exportIr)
      ])
    ]),
    el("main", { class: `shell mobile-${state.mobilePane}` }, [
      renderMobilePaneTabs(),
      renderSidebar(diagnostics),
      el("section", { class: "main" }, [
        renderViewTabs(),
        state.beginnerMode && state.activeView === "workspace" ? renderBeginnerHome(diagnostics) : null,
        renderSummary(summary, diagnostics),
        renderActiveView(diagnostics)
      ]),
      renderInspector(diagnostics)
    ])
  );
}

function button(label, onClick, className = "button") {
  return el("button", { class: className, type: "button", onClick, text: label });
}

function renderMobilePaneTabs() {
  return el("nav", { class: "mobile-pane-tabs" }, [
    mobilePaneButton("main", "Main"),
    mobilePaneButton("catalog", "Catalog"),
    mobilePaneButton("inspect", "Inspect")
  ]);
}

function mobilePaneButton(pane, label) {
  return el("button", {
    class: state.mobilePane === pane ? "mobile-pane-tab active" : "mobile-pane-tab",
    type: "button",
    onClick: () => {
      state.mobilePane = pane;
      render();
    },
    text: label
  });
}

function setArchitecture(architecture) {
  state.architecture = architecture;
  state.selectedResourceId = architecture.resources[0]?.id || null;
  state.generated = null;
  state.drift = [];
  state.plan = null;
  state.approval = null;
  state.applyResult = null;
  save();
  render();
}

function renderSidebar(diagnostics) {
  const catalogItems = searchCatalog(state.catalogQuery).slice(0, 28);
  return el("aside", { class: "sidebar" }, [
    el("div", { class: "panel compact" }, [
      el("label", { class: "field-label", text: "Catalog" }),
      el("input", {
        value: state.catalogQuery,
        placeholder: "Search GKE, BigQuery, raw...",
        onInput: (event) => {
          state.catalogQuery = event.target.value;
          render();
        }
      }),
      el("div", { class: "catalog" }, catalogItems.map((item) =>
        el("button", {
          class: "catalog-item",
          type: "button",
          onClick: () => {
            state.architecture = addResource(state.architecture, item.type, { position: { x: 80 + Math.random() * 520, y: 80 + Math.random() * 260 } });
            state.mobilePane = "main";
            save();
            render();
          }
        }, [
          el("span", { class: `dot dot-${item.support}`, text: "" }),
          el("strong", { text: item.label }),
          el("small", { text: `${item.support} / ${item.stage}` })
        ])
      ))
    ]),
    el("div", { class: "panel compact" }, [
      el("label", { class: "field-label", text: "Acceptance Scenarios" }),
      ...ACCEPTANCE_SCENARIOS.map((scenario) => button(`${scenario.id} ${scenario.label}`, () => setArchitecture(scenario.load()), "scenario-button"))
    ]),
    el("div", { class: "panel compact" }, [
      el("label", { class: "field-label", text: "Open Diagnostics" }),
      ...diagnostics.slice(0, 8).map((item) => el("div", { class: "diag-row" }, [
        el("span", { class: severityClass(item.severity), text: item.severity }),
        el("span", { text: item.title })
      ]))
    ])
  ]);
}

function renderBeginnerHome(diagnostics) {
  const actions = nextBeginnerActions(state.architecture, diagnostics);
  const guidedPlan = GUIDED_BUILD_PLANS.find((plan) => plan.id === state.guidedPlanId) || GUIDED_BUILD_PLANS[0];
  const done = completedGuidedSteps(state.architecture, guidedPlan);
  const next = nextGuidedStep(state.architecture, guidedPlan);
  return el("section", { class: "beginner-strip" }, [
    el("div", { class: "beginner-intro" }, [
      el("strong", { text: "まず目的を選ぶ" }),
      el("p", { text: "CloudBricksは、構成図を作りながらGoogle Cloudの部品、通信、権限、生成コードを学ぶIDEです。" })
    ]),
    el("div", { class: "path-grid" }, BEGINNER_PATHS.map((path) =>
      el("button", {
        class: "path-card",
        type: "button",
        onClick: () => setArchitecture(path.load())
      }, [
        el("strong", { text: path.title }),
        el("span", { text: path.subtitle }),
        el("small", { text: path.outcome })
      ])
    )),
    el("div", { class: "guided-builder" }, [
      el("div", { class: "guided-builder-head" }, [
        el("div", {}, [
          el("strong", { text: "何もない状態から作る" }),
          el("p", { text: guidedPlan.plainGoal })
        ]),
        el("div", { class: "guided-intent" }, [
          el("input", {
            value: state.guidedIntent,
            placeholder: "例: webapiをつくりたい",
            onInput: (event) => {
              state.guidedIntent = event.target.value;
              state.guidedPlanId = findGuidedPlan(event.target.value).id;
              render();
            }
          }),
          button("空で開始", () => {
            state.architecture = createEmptyGuidedArchitecture();
            state.guidedPlanId = findGuidedPlan(state.guidedIntent).id;
            state.selectedResourceId = null;
            save();
            render();
          }),
          button(next ? `次: ${next.title}` : "完成", () => {
            state.architecture = applyNextGuidedStep(state.architecture, guidedPlan);
            state.selectedResourceId = state.architecture.resources.at(-1)?.id || state.selectedResourceId;
            save();
            render();
          }, next ? "button primary" : "button")
        ])
      ]),
      el("div", { class: "step-list" }, guidedPlan.steps.map((step, index) => {
        const status = done.some((item) => item.id === step.id) ? "done" : next?.id === step.id ? "current" : "todo";
        return el("article", { class: `step-card step-${status}` }, [
          el("span", { class: "step-number", text: String(index + 1) }),
          el("div", {}, [
            el("strong", { text: step.title }),
            el("p", { text: step.why })
          ])
        ]);
      }))
    ]),
    el("div", { class: "next-box" }, [
      el("strong", { text: "次にやること" }),
      ...actions.map((action) => el("p", { text: action }))
    ])
  ]);
}

function renderViewTabs() {
  return el("nav", { class: "tabs" }, views.map((view) =>
    el("button", {
      class: state.activeView === view.id ? "tab active" : "tab",
      type: "button",
      onClick: () => {
        state.activeView = view.id;
        render();
      },
      text: view.label
    })
  ));
}

function renderSummary(summary, diagnostics) {
  return el("section", { class: "summary-grid" }, [
    metric("Resources", summary.resources),
    metric("Relationships", summary.relationships),
    metric("Flows", summary.flows),
    metric("Semantic", summary.semantic),
    metric("Schema", summary.schemaDriven),
    metric("Raw", summary.raw),
    metric("Critical", diagnostics.filter((item) => item.severity === "critical").length),
    metric("Errors", diagnostics.filter((item) => item.severity === "error").length)
  ]);
}

function metric(label, value) {
  return el("div", { class: "metric" }, [el("span", { text: label }), el("strong", { text: String(value) })]);
}

function renderActiveView(diagnostics) {
  const map = {
    workspace: () => renderWorkspace(diagnostics),
    graph: renderGraph,
    network: () => renderFlowView("traffic"),
    security: () => renderSecurity(diagnostics),
    data: () => renderFlowView("data"),
    control: () => renderFlowView("control"),
    observability: renderObservability,
    code: () => renderCodeDeploy(diagnostics)
  };
  return map[state.activeView]();
}

function renderWorkspace(diagnostics) {
  return el("section", { class: "workspace-grid" }, [
    el("div", { class: "panel" }, [
      el("div", { class: "panel-title" }, [el("h2", { text: state.beginnerMode ? "構成部品" : "Blocks" }), button("Add traffic", addTrafficFlow)]),
      state.beginnerMode ? el("p", { class: "helper", text: "ここに並ぶ1つ1つがGoogle Cloudの部品です。クリックすると、右側に「何か」「なぜ必要か」「設定」が出ます。" }) : null,
      el("div", { class: "resource-list" }, state.architecture.resources.map(renderResourceCard))
    ]),
    el("div", { class: "panel" }, [
      el("div", { class: "panel-title" }, [el("h2", { text: state.beginnerMode ? "いまの注意点" : "Learning & Diagnostics" })]),
      state.beginnerMode ? el("p", { class: "helper", text: "赤や黄色の項目は、クラウド構成で事故につながりやすいポイントです。理由と直し方を一緒に表示します。" }) : null,
      ...diagnostics.map(renderDiagnostic),
      ...wellArchitectedReview(state.architecture, diagnostics).map((item) => el("div", { class: "review-row" }, [
        el("strong", { text: item.pillar }),
        el("span", { class: `status-${item.status}`, text: item.status }),
        el("p", { text: item.recommendation })
      ]))
    ])
  ]);
}

function renderResourceCard(resource) {
  const beginner = beginnerExplanation(resource);
  return el("article", {
    class: state.selectedResourceId === resource.id ? "resource-card selected" : "resource-card",
    onClick: () => {
      state.selectedResourceId = resource.id;
      if (window.matchMedia("(max-width: 820px)").matches) state.mobilePane = "inspect";
      render();
    }
  }, [
    el("div", { class: "card-head" }, [
      el("strong", { text: resource.label }),
      el("span", { class: `pill pill-${resource.support}`, text: resource.support })
    ]),
    el("code", { text: resource.id }),
    state.beginnerMode ? el("p", { text: `${beginner.plain}: ${beginner.why}` }) : el("p", { text: `${resource.type} / owner: ${resource.management.owner}` })
  ]);
}

function renderDiagnostic(item) {
  return el("article", { class: "diagnostic" }, [
    el("div", {}, [el("span", { class: severityClass(item.severity), text: item.severity }), el("strong", { text: item.title })]),
    el("p", { text: item.detail }),
    el("small", { text: item.suggestion })
  ]);
}

function renderGraph() {
  const archmap = makeArchmapPanel();
  return el("section", { class: "panel canvas-panel" }, [
    el("div", { class: "panel-title" }, [
      el("h2", { text: state.beginnerMode ? "構成図" : "Archmap Semantic Diagram" }),
      el("div", { class: "inline-actions" }, [
        button("Relate selected to first", relateSelected),
        button("Open DSL", () => {
          state.activeView = "code";
          state.generated = { ...generateAll(state.architecture), archmapSource: archmap.source };
          render();
        })
      ])
    ]),
    state.beginnerMode ? el("p", { class: "helper", text: "箱がGoogle Cloudの部品、線が関係や通信です。Network/Data/Securityタブに切り替えると、同じ構成を別の見方で確認できます。" }) : null,
    archmap.panel,
    el("details", {}, [
      el("summary", { text: "Archmap DSL" }),
      el("pre", { class: "code", text: archmap.source })
    ]),
    el("details", {}, [
      el("summary", { text: "Rendered SVG validation" }),
      el("pre", { class: "code", text: JSON.stringify(archmap.validation, null, 2) })
    ])
  ]);
}

function makeArchmapPanel() {
  const source = architectureToArchmapSource(state.architecture);
  const panel = el("div", { class: "archmap-shell" });
  const toolbar = el("div", { class: "cloudbricks-archmap-toolbar" });
  const zoomBar = el("div", { class: "cloudbricks-zoom-toolbar" });
  const canvas = el("div", { class: "archmap-canvas" });
  panel.append(toolbar, zoomBar, canvas);

  let result = null;
  let panZoom = null;
  let current = {
    baseView: "overview",
    renderMode: "2d",
    overlays: ["subgraph", "zone", "boundary", "dataflow", "permission", "validation"],
    abstractionLocked: false
  };
  let validation = [];

  const fitAfterLayout = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => panZoom?.fit?.());
    });
  };

  const redraw = () => {
    try {
      const model = parse(source);
      result?.destroy?.();
      panZoom?.dispose?.();
      result = renderArchmap(model, {
        baseView: current.baseView,
        renderMode: current.renderMode,
        overlays: current.overlays,
        abstractionLocked: current.abstractionLocked,
        interactive: false,
        target: canvas
      });
      panZoom = attachPanZoom(canvas);
      fitAfterLayout();
      validation = result.svg ? renderArchmapSvg(state.architecture, current.baseView, current).validation : [];
    } catch (error) {
      canvas.replaceChildren(el("pre", { class: "code", text: `${error.message}\n\n${source}` }));
      validation = [{ message: error.message }];
    }
  };

  const tags = createDiagramTags({
    target: toolbar,
    state: current,
    views: [
      { value: "overview", label: "Overview" },
      { value: "layer", label: "Layer" },
      { value: "zone", label: "Zone" },
      { value: "auth", label: "Auth" },
      { value: "dataflow", label: "Data Flow" },
      { value: "boundary", label: "Boundary" },
      { value: "validation", label: "Validation" }
    ],
    renderModes: [
      { value: "2d", label: "2D" },
      { value: "isometric", label: "Iso" }
    ],
    overlays: [
      { value: "subgraph", label: "subgraph" },
      { value: "zone", label: "zone" },
      { value: "dataflow", label: "dataflow" },
      { value: "boundary", label: "boundary" },
      { value: "permission", label: "permission" },
      { value: "validation", label: "validation" }
    ],
    onChange: (next) => {
      current = next;
      redraw();
    },
    onAction: (action, next) => {
      current = next;
      if (action === "fit") fitAfterLayout();
      else if (action === "reset") panZoom?.reset?.();
      else if (action === "download") result?.downloadSvg?.("cloudbricks-archmap.svg");
      else if (action === "fullscreen") {
        panel.classList.toggle("archmap-fullscreen");
        fitAfterLayout();
      }
      else redraw();
    }
  });
  toolbar.append(tags.element);
  const zoomByWheel = (deltaY) => {
    const rect = canvas.getBoundingClientRect();
    canvas.dispatchEvent(new WheelEvent("wheel", {
      deltaY,
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2,
      bubbles: true,
      cancelable: true
    }));
  };
  zoomBar.append(
    button("−", () => zoomByWheel(360), "icon-button"),
    button("+", () => zoomByWheel(-360), "icon-button"),
    button("100%", () => panZoom?.reset?.(), "button"),
    button("Fit", fitAfterLayout, "button"),
    el("span", { class: "zoom-hint", text: "ドラッグで移動 / ホイール・ピンチ・+/−でズーム" })
  );
  redraw();
  return { panel, source, validation };
}

function renderFlowView(type) {
  const flows = state.architecture.flows.filter((flow) => flow.type === type);
  return el("section", { class: "panel" }, [
    el("div", { class: "panel-title" }, [el("h2", { text: `${type[0].toUpperCase()}${type.slice(1)} flows` }), button(`Add ${type}`, () => addTypedFlow(type))]),
    state.beginnerMode ? el("p", { class: "helper", text: flowHelp(type) }) : null,
    el("div", { class: "flow-list" }, flows.map((flow) => el("article", { class: "flow-card" }, [
      el("strong", { text: `${flow.from} -> ${flow.to}` }),
      el("p", { text: [flow.protocol, flow.port, flow.action].filter(Boolean).join(" / ") || "configured in IR" }),
      el("code", { text: flow.id })
    ]))),
    el("pre", { class: "ir-preview", text: JSON.stringify({ flows }, null, 2) })
  ]);
}

function flowHelp(type) {
  if (type === "traffic") return "通信線です。例: ユーザーからLoad Balancer、VMからVM、サービスからDBへ届くかを見ます。";
  if (type === "data") return "データの流れです。例: Pub/Subでイベントを渡す、SpannerからBigQueryへ分析データを送る、などです。";
  return "制御の流れです。例: WorkflowsがAPIを順番に呼ぶ、Schedulerが処理を起動する、などです。";
}

function renderSecurity(diagnostics) {
  const securityResources = state.architecture.resources.filter((resource) => ["iam", "security"].includes(resource.type.split(".")[1]) || resource.type.includes("serviceAccount") || resource.type.includes("vpcServiceControl") || resource.type.includes("firewall"));
  return el("section", { class: "workspace-grid" }, [
    el("div", { class: "panel" }, [
      el("div", { class: "panel-title" }, [el("h2", { text: "Security and Ownership" })]),
      ...securityResources.map(renderResourceCard)
    ]),
    el("div", { class: "panel" }, [
      el("div", { class: "panel-title" }, [el("h2", { text: "Guardrails" })]),
      ...diagnostics.filter((item) => ["critical", "error", "warning"].includes(item.severity)).map(renderDiagnostic),
      el("pre", { class: "ir-preview", text: JSON.stringify(state.architecture.resources.map((resource) => ({ id: resource.id, owner: resource.management.owner, provenance: resource.provenance })), null, 2) })
    ])
  ]);
}

function renderObservability() {
  const observed = state.architecture.relationships.filter((rel) => rel.type === "observes");
  const generated = generateAll(state.architecture).monitoringJson;
  return el("section", { class: "workspace-grid" }, [
    el("div", { class: "panel" }, [
      el("div", { class: "panel-title" }, [el("h2", { text: "Observes Relationships" })]),
      ...observed.map((rel) => el("article", { class: "flow-card" }, [el("strong", { text: `${rel.from} observes ${rel.to}` })])),
      button("Attach monitoring to selected", attachMonitoring)
    ]),
    el("div", { class: "panel" }, [
      el("div", { class: "panel-title" }, [el("h2", { text: "Monitoring JSON" })]),
      el("pre", { class: "code", text: JSON.stringify(generated, null, 2) })
    ])
  ]);
}

function renderCodeDeploy() {
  const generated = state.generated || { ...generateAll(state.architecture), archmapSource: architectureToArchmapSource(state.architecture) };
  const matrix = generationSupportMatrix(state.architecture);
  const compatibility = compatibilityReport(state.architecture);
  const slo = operationalSloPack(state.architecture);
  return el("section", { class: "code-grid" }, [
    el("div", { class: "panel" }, [
      el("div", { class: "panel-title" }, [
        el("h2", { text: state.beginnerMode ? "コード化" : "Generate" }),
        button("Regenerate", () => {
          state.generated = generateAll(state.architecture);
          render();
        })
      ]),
      state.beginnerMode ? el("p", { class: "helper", text: "ここで構成図をTerraformやYAMLやGoに変換します。まずTerraform HCLを見れば「どんなクラウド部品が作られるか」が読みやすいです。" }) : null,
      el("pre", { class: "code", text: generated.terraformHcl || "# No Terraform preview" }),
      el("details", {}, [el("summary", { text: "Terraform JSON" }), el("pre", { class: "code", text: JSON.stringify(generated.terraformJson, null, 2) })]),
      el("details", {}, [el("summary", { text: "Config Connector YAML" }), el("pre", { class: "code", text: generated.configConnectorYaml || "# No resources" })]),
      el("details", {}, [el("summary", { text: "Kubernetes Manifest" }), el("pre", { class: "code", text: generated.kubernetesManifest || "# No resources" })]),
      el("details", {}, [el("summary", { text: "Workflows YAML" }), el("pre", { class: "code", text: generated.workflowsYaml || "# No workflows" })]),
      el("details", {}, [el("summary", { text: "Go" }), el("pre", { class: "code", text: generated.go })]),
      el("details", {}, [el("summary", { text: "Archmap DSL" }), el("pre", { class: "code", text: generated.archmapSource })])
    ]),
    el("div", { class: "panel" }, [
      el("div", { class: "panel-title" }, [el("h2", { text: state.beginnerMode ? "実行前チェック" : "Import, Drift, Approval" })]),
      state.beginnerMode ? el("p", { class: "helper", text: "いきなり作らず、差分を見て、危険な変更を確認して、承認してから進めます。CloudBricks内のapplyは安全なシミュレーションです。" }) : null,
      button("Simulate import/drift", () => {
        state.drift = diffArchitectures(state.architecture, simulateObservedEnvironment(state.architecture));
        render();
      }),
      button("Create plan preview", async () => {
        state.plan = await createPlanPreview(state.architecture, state.drift);
        state.approval = null;
        state.applyResult = null;
        render();
      }),
      button("Approve plan", async () => {
        if (!state.plan) state.plan = await createPlanPreview(state.architecture, state.drift);
        state.approval = await approvePlan(state.plan, "cloudbricks-local-operator");
        render();
      }),
      button("Simulate apply", () => {
        state.applyResult = simulateApply(state.plan, state.approval);
        render();
      }),
      el("h3", { text: "Drift" }),
      el("pre", { class: "code", text: JSON.stringify(state.drift, null, 2) }),
      el("h3", { text: "Plan" }),
      el("pre", { class: "code", text: JSON.stringify(state.plan, null, 2) }),
      el("h3", { text: "Approval / Apply" }),
      el("pre", { class: "code", text: JSON.stringify({ approval: state.approval, apply: state.applyResult }, null, 2) }),
      el("h3", { text: "Support Matrix" }),
      el("pre", { class: "code", text: JSON.stringify(matrix, null, 2) }),
      el("h3", { text: "P3 Review / RBAC / Operations" }),
      button("Open enterprise review", () => {
        state.review = createReviewSession(state.architecture, [
          { role: "architect", name: "Architecture Reviewer" },
          { role: "security", name: "Security Reviewer" },
          { role: "sre", name: "SRE Reviewer" }
        ]);
        render();
      }),
      button("Security approval", () => {
        if (!state.review) state.review = createReviewSession(state.architecture);
        state.review = recordApproval(state.review, "security", "Security Reviewer", "security");
        render();
      }),
      button("Operational approval", () => {
        if (!state.review) state.review = createReviewSession(state.architecture);
        state.review = recordApproval(state.review, "sre", "SRE Reviewer", "operational");
        render();
      }),
      el("pre", { class: "code", text: JSON.stringify({
        review: state.review,
        servicePacks: servicePackRegistry(),
        compatibility,
        operationalSlo: slo
      }, null, 2) })
    ])
  ]);
}

function renderInspector() {
  const selected = state.architecture.resources.find((resource) => resource.id === state.selectedResourceId);
  if (!selected) {
    return el("aside", { class: "inspector" }, [el("div", { class: "panel compact" }, [el("h2", { text: "Inspector" }), el("p", { text: "Select a block." })])]);
  }
  const catalog = CATALOG.find((item) => item.type === selected.type);
  const beginner = beginnerExplanation(selected);
  return el("aside", { class: "inspector" }, [
    el("div", { class: "panel compact" }, [
      el("div", { class: "panel-title" }, [el("h2", { text: selected.label }), button("Delete", () => {
        state.architecture = removeResource(state.architecture, selected.id);
        state.selectedResourceId = state.architecture.resources[0]?.id || null;
        state.mobilePane = "main";
        save();
        render();
      }, "button danger")]),
      el("code", { text: selected.id }),
      state.beginnerMode ? el("div", { class: "plain-explain" }, [
        el("strong", { text: beginner.plain }),
        el("p", { text: beginner.why }),
        el("small", { text: catalog?.explanation || "Raw extension retained in IR." })
      ]) : el("p", { text: catalog?.explanation || "Raw extension retained in IR." }),
      el("label", { class: "field-label", text: "Owner" }),
      el("select", { onChange: (event) => updateSelected({ management: { owner: event.target.value }, owner: event.target.value }) }, [
        ...["terraform", "config-connector", "kubernetes-controller", "google-managed", "direct-api", "external"].map((owner) =>
          el("option", { value: owner, selected: selected.management.owner === owner ? "selected" : null, text: owner })
        )
      ]),
      el("label", { class: "field-label", text: "Properties JSON" }),
      el("textarea", {
        rows: "14",
        spellcheck: "false",
        value: JSON.stringify(selected.properties, null, 2),
        onChange: (event) => {
          try {
            updateSelected({ properties: JSON.parse(event.target.value) });
          } catch {
            event.target.classList.add("invalid");
          }
        }
      }),
      el("label", { class: "field-label", text: "IR slice" }),
      el("pre", { class: "ir-preview", text: JSON.stringify(selected, null, 2) })
    ])
  ]);
}

function updateSelected(patch) {
  state.architecture = updateResource(state.architecture, state.selectedResourceId, patch);
  save();
  render();
}

function addTrafficFlow() {
  const [from, to] = state.architecture.resources.filter((resource) => resource.type === "gcp.vm");
  if (!from || !to) return;
  state.architecture = addFlow(state.architecture, { type: "traffic", from: from.id, to: to.id, protocol: "tcp", port: 8080 });
  save();
  render();
}

function addTypedFlow(type) {
  const [from, to] = state.architecture.resources;
  if (!from || !to) return;
  state.architecture = addFlow(state.architecture, { type, from: from.id, to: to.id, protocol: type === "traffic" ? "tcp" : "", port: type === "traffic" ? 443 : null, action: type === "data" ? "read/write" : "invoke" });
  save();
  render();
}

function relateSelected() {
  const first = state.architecture.resources[0];
  if (!first || !state.selectedResourceId || first.id === state.selectedResourceId) return;
  state.architecture = addRelationship(state.architecture, { type: "references", from: first.id, to: state.selectedResourceId });
  save();
  render();
}

function attachMonitoring() {
  const monitoring = state.architecture.resources.find((resource) => resource.type === "gcp.monitoringPack");
  if (!monitoring || !state.selectedResourceId) return;
  const targetRefs = Array.from(new Set([...(monitoring.properties.targetRefs || []), state.selectedResourceId]));
  state.architecture = updateResource(state.architecture, monitoring.id, { properties: { targetRefs } });
  state.architecture = addRelationship(state.architecture, { type: "observes", from: monitoring.id, to: state.selectedResourceId });
  save();
  render();
}

function exportIr() {
  const blob = new Blob([JSON.stringify(state.architecture, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = el("a", { href: url, download: `${state.architecture.metadata.name}.cloudbricks.json` });
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

render();
