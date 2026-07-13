const Zo = "0.2.1", oi = /* @__PURE__ */ new Set([
  // actor / client
  "user",
  "external_user",
  "client_app",
  "web_app",
  "mobile_app",
  "android_app",
  "ios_app",
  "desktop_app",
  "admin_console",
  "external_partner",
  "subgraph",
  "zone",
  "screen",
  "page",
  "tab",
  "modal",
  "dialog",
  "drawer",
  "form",
  "webview",
  "external_page",
  "auth_guard",
  "error_screen",
  "completion_screen",
  "activity",
  "decision",
  "start",
  "end",
  // edge / gateway
  "cdn",
  "waf",
  "load_balancer",
  "api_gateway",
  "ingress",
  "reverse_proxy",
  "firewall",
  // runtime
  "runtime_service",
  "serverless_service",
  "container_service",
  "function",
  "kubernetes_service",
  "kubernetes_cluster",
  "pod",
  "vm",
  "batch_job",
  "workflow",
  "legacy_api",
  // data / messaging
  "database",
  "relational_database",
  "nosql_database",
  "object_storage",
  "file_storage",
  "queue",
  "topic",
  "event_bus",
  "cache",
  "data_warehouse",
  "legacy_database",
  // identity / security
  "identity_provider",
  "oauth_provider",
  "auth_service",
  "service_account",
  "iam_role",
  "iam_policy",
  "rbac_role",
  "secret",
  "certificate",
  "token",
  // network
  "vpc",
  "subnet",
  "nat",
  "vpn",
  "interconnect",
  "direct_connect",
  "private_link",
  "vpc_peering",
  "dns",
  "router",
  "network_boundary",
  // operations
  "logging",
  "monitoring",
  "alerting",
  "tracing",
  "ci_cd",
  "repository",
  "artifact_registry"
]), ri = /* @__PURE__ */ new Set([
  "client",
  "edge",
  "runtime",
  "data",
  "messaging",
  "identity",
  "network",
  "operations",
  "external"
]), ii = /* @__PURE__ */ new Set([
  "request",
  "response",
  "request_response",
  "data_access",
  "data_write",
  "data_read",
  "replication",
  "sync",
  "batch",
  "event_publish",
  "event_subscribe",
  "message_send",
  "message_receive",
  "auth",
  "token_issue",
  "token_validate",
  "permission_grant",
  "admin_operation",
  "deployment",
  "monitoring",
  "logging",
  "telemetry_export",
  "metrics_export",
  "log_export",
  "trace_export",
  "security_scan",
  "compliance_scan",
  "network_route",
  "navigate",
  "submit",
  "back",
  "redirect",
  "deep_link",
  "open_modal",
  "close_modal",
  "switch_tab",
  "auth_check",
  "api_call",
  "success",
  "error",
  "auto"
]), ai = /* @__PURE__ */ new Set([
  "trust_boundary",
  "network_boundary",
  "cloud_boundary",
  "region_boundary",
  "subnet_boundary",
  "org_boundary",
  "policy_boundary"
]), si = /* @__PURE__ */ new Set([
  "provider",
  "cloud",
  "folder",
  "project",
  "region",
  "zone",
  "network",
  "subnet",
  "cluster",
  "namespace",
  "client",
  "internet",
  "saas",
  "onprem",
  "partner",
  "operations",
  "identity"
]), ci = /* @__PURE__ */ new Set([
  "user",
  "external_user",
  "identity_provider",
  "oauth_provider",
  "auth_service",
  "service_account",
  "iam_role",
  "iam_policy",
  "rbac_role",
  "secret",
  "certificate",
  "token"
]), li = /* @__PURE__ */ new Set([
  "public",
  "internal",
  "confidential",
  "personal",
  "secret",
  "restricted",
  "regulated"
]), di = /* @__PURE__ */ new Set([
  "planned",
  "active",
  "deprecated",
  "removing"
]);
let Xo;
function pi() {
  return Xo;
}
const nn = () => typeof performance < "u" ? performance.now() : Date.now(), ui = [
  "client",
  "edge",
  "runtime",
  "data",
  "messaging",
  "identity",
  "network",
  "operations",
  "external"
], Qo = new Map(ui.map((e, t) => [e, t])), ao = [
  "client",
  "internet",
  "edge",
  "gcp",
  "aws",
  "azure",
  "onprem",
  "saas",
  "partner",
  "identity",
  "operations",
  "unknown"
], fi = [
  "applications",
  "application_framework",
  "libraries",
  "linux_kernel",
  "baseband"
], hi = new Map(fi.map((e, t) => [e, t])), Rn = 48, Jo = 56, gi = 260, mi = 560, yi = 240, bi = 6.5, xi = 14, vi = 42, wi = 170, qt = 72, so = 128, _i = 28, co = 116, ht = 40, Nt = 22, lo = 36;
function po(e) {
  return Math.max(Jo, Math.min(gi, e.length * bi + xi * 2));
}
function ki(e, t = 0, n = 0, r = !1) {
  const o = Math.max(0, t - 4), a = n > 0 ? Math.ceil(n / 6) : 0, s = 38, d = n > 0 ? Math.min(6, n) * s + 28 : 0, l = r ? po(e) + vi : 0;
  return {
    w: Math.min(mi, Math.max(po(e), d, l) + o * 18),
    h: Math.min(yi, Rn + o * 10 + a * s)
  };
}
function uo(e) {
  return e ? Qo.get(e) ?? 0 : 0;
}
function er(e) {
  const t = e.androidLayer;
  if (e.androidComponent === "application" || e.androidComponent === "activity") return "applications";
  if (t === "framework_api" || t === "framework_service" || t === "system_service" || t === "ipc")
    return "application_framework";
  if (t === "hal" || t === "native_library" || t === "vendor_library") return "libraries";
  if (t === "kernel_driver" || e.provider === "linux") return "linux_kernel";
  if (t === "hardware" || t === "hardware_controller" || e.provider === "device") return "baseband";
  if (e.provider === "android" && e.layer === "client") return "applications";
}
function tr(e) {
  return er(e) ?? e.layer ?? "";
}
function Mi(e) {
  const n = e.some((a) => !!er(a)) ? hi : Qo;
  let r = n.size;
  const o = /* @__PURE__ */ new Map();
  for (const a of e) {
    const s = tr(a);
    !s || n.has(s) || o.has(s) || o.set(s, r++);
  }
  return (a) => a ? n.get(a) ?? o.get(a) ?? r : r;
}
function Cn(e) {
  const t = new Map(ao.map((o, a) => [o, a]));
  let n = ao.length;
  for (const o of e)
    o && !t.has(o) && t.set(o, n++);
  const r = t.get("unknown");
  return (o) => o ? t.get(o) ?? r : r;
}
function Si(e, t) {
  const n = new Map(e.map((r) => [r, 0]));
  for (let r = 0; r < e.length; r++) {
    let o = !1;
    for (const a of t) {
      const s = n.get(a.from), d = n.get(a.to);
      s === void 0 || d === void 0 || d < s + 1 && (n.set(a.to, s + 1), o = !0);
    }
    if (!o) break;
  }
  return n;
}
function Ai(e, t = {}) {
  var J;
  const n = nn(), r = t.direction ?? e.direction, o = r === "LR", a = t.rankBy ?? "topo", s = t.laneBy ?? "zone", d = t.laneGap ?? so, l = e.nodes.map((b) => b.id), p = new Set(l), m = e.edges.filter(
    (b) => p.has(b.from) && p.has(b.to)
  ), h = new Map(l.map((b) => [b, 0]));
  for (const b of m)
    h.set(b.from, (h.get(b.from) ?? 0) + 1), h.set(b.to, (h.get(b.to) ?? 0) + 1);
  const g = /* @__PURE__ */ new Map();
  for (const b of e.nodes)
    b.principal && g.set(b.principal, [...g.get(b.principal) ?? [], b.id]);
  const v = new Map(e.identities.map((b) => {
    const M = Array.isArray(b.attachedTo) ? b.attachedTo : b.attachedTo ? [b.attachedTo] : [];
    return [b.id, M.filter((q) => p.has(q))];
  }));
  for (const b of e.permissions) {
    const M = typeof b.resource == "string" ? b.resource : ((J = b.resource) == null ? void 0 : J.type) === "node" ? b.resource.id : void 0;
    if (!M || !p.has(M)) continue;
    const q = [
      ...g.get(b.principal) ?? [],
      ...v.get(b.principal) ?? []
    ].filter((f, I, U) => U.indexOf(f) === I);
    for (const f of q)
      f !== M && (h.set(f, (h.get(f) ?? 0) + 1), h.set(M, (h.get(M) ?? 0) + 1));
  }
  const E = new Map(e.nodes.map((b) => {
    var M;
    return [b.id, ki(b.label, h.get(b.id) ?? 0, b.abstraction ? ((M = b.contains) == null ? void 0 : M.length) ?? 0 : 0, !!b.provider)];
  })), O = e.nodes.length > 0 && e.nodes.every((b) => b.layer);
  let H;
  if (a === "layer" && O)
    H = new Map(e.nodes.map((b) => [b.id, uo(b.layer)]));
  else if (a === "zone") {
    const b = Cn(e.nodes.map((M) => M.zone));
    H = new Map(e.nodes.map((M) => [M.id, b(M.zone)]));
  } else
    H = Si(l, m);
  const C = new Map(e.nodes.map((b, M) => [b.id, M])), _ = /* @__PURE__ */ new Map();
  for (const b of e.nodes) {
    const M = H.get(b.id) ?? 0;
    _.has(M) || _.set(M, []), _.get(M).push(b);
  }
  const R = [..._.keys()].sort((b, M) => b - M), oe = Mi(e.nodes), P = (b) => s === "layer" ? tr(b) : b.zone ?? "", T = [];
  for (const b of e.nodes) {
    const M = P(b);
    T.includes(M) || T.push(M);
  }
  const le = Cn(e.nodes.map((b) => b.zone)), Se = [...T].sort((b, M) => {
    const q = b === "" ? Number.MAX_SAFE_INTEGER : s === "layer" ? oe(b) : le(b), f = M === "" ? Number.MAX_SAFE_INTEGER : s === "layer" ? oe(M) : le(M);
    return q - f || T.indexOf(b) - T.indexOf(M);
  }), $e = new Map(Se.map((b, M) => [b, M]));
  for (const b of R)
    _.get(b).sort((M, q) => {
      const f = $e.get(P(M)), I = $e.get(P(q));
      return f !== I ? f - I : (C.get(M.id) ?? 0) - (C.get(q.id) ?? 0);
    });
  {
    const b = /* @__PURE__ */ new Map();
    for (const f of l) b.set(f, []);
    for (const f of m)
      b.get(f.from).push(f.to), b.get(f.to).push(f.from);
    const M = /* @__PURE__ */ new Map();
    (() => {
      for (const f of R) _.get(f).forEach((I, U) => M.set(I.id, U));
    })();
    for (let f = 0; f < 6; f++)
      for (const I of R) {
        const U = _.get(I), G = /* @__PURE__ */ new Map();
        for (const K of U) {
          const re = b.get(K.id).map((Y) => M.get(Y)).filter((Y) => Y !== void 0);
          G.set(K.id, re.length ? re.reduce((Y, ne) => Y + ne, 0) / re.length : M.get(K.id));
        }
        U.sort((K, re) => {
          const Y = $e.get(P(K)), ne = $e.get(P(re));
          return Y !== ne ? Y - ne : G.get(K.id) - G.get(re.id) || (C.get(K.id) ?? 0) - (C.get(re.id) ?? 0);
        }), U.forEach((K, re) => M.set(K.id, re));
      }
  }
  const S = /* @__PURE__ */ new Map(), he = /* @__PURE__ */ new Map();
  for (const b of R) {
    let M = 0;
    if (s === "layer" && o) {
      const q = /* @__PURE__ */ new Map();
      for (const f of _.get(b)) {
        const I = E.get(f.id), U = P(f);
        q.set(U, (q.get(U) ?? 0) + I.w + qt);
      }
      M = Math.max(...[...q.values()].map((f) => f - qt), Jo);
    } else
      for (const q of _.get(b)) {
        const f = E.get(q.id);
        M = Math.max(M, o ? f.w : f.h);
      }
    he.set(b, M);
  }
  const Be = /* @__PURE__ */ new Map();
  {
    let b = ht;
    for (const M of R)
      Be.set(M, b), b += he.get(M) + wi;
  }
  const Ie = (b) => {
    const M = E.get(b.id);
    return o ? M.h : M.w;
  }, B = /* @__PURE__ */ new Map();
  if (s === "layer")
    for (const b of Se) B.set(b, co);
  else
    for (const b of R) {
      const M = /* @__PURE__ */ new Map();
      for (const q of _.get(b))
        M.set(P(q), (M.get(P(q)) ?? 0) + Ie(q) + qt);
      for (const [q, f] of M)
        B.set(q, Math.max(B.get(q) ?? 0, f - qt));
    }
  const D = /* @__PURE__ */ new Map();
  {
    let b = ht;
    for (const M of Se)
      D.set(M, b), b += (B.get(M) ?? Rn) + (s === "layer" ? _i : d);
  }
  const W = Se.length ? D.get(Se[Se.length - 1]) + (B.get(Se[Se.length - 1]) ?? Rn) + ht : ht * 2;
  for (const b of R) {
    const M = Be.get(b), q = he.get(b), f = /* @__PURE__ */ new Map();
    for (const I of _.get(b)) {
      const { w: U, h: G } = E.get(I.id), K = P(I), re = Ie(I), Y = f.get(K) ?? (s === "layer" && o ? M : D.get(K));
      f.set(K, Y + (s === "layer" && o ? U : re) + qt);
      let ne, ee;
      o && s === "layer" ? (ne = Y, ee = D.get(K) + ((B.get(K) ?? co) - G) / 2) : o ? (ne = M + (q - U) / 2, ee = Y) : (ne = Y, ee = M + (q - G) / 2), S.set(I.id, { id: I.id, label: I.label, shape: I.shape, x: ne, y: ee, z: uo(I.layer), w: U, h: G, abstraction: I.abstraction });
    }
  }
  if (t.stackZoneBlocks && s === "layer" && o) {
    const b = new Map(e.nodes.map((U) => [U.id, U.resolvedZone === "unknown" ? void 0 : U.resolvedZone ?? U.zone])), M = /* @__PURE__ */ new Map();
    for (const U of S.values()) {
      const G = b.get(U.id);
      G && M.set(G, [...M.get(G) ?? [], U]);
    }
    const q = Cn([...M.keys()]), f = [...M.entries()].map(([U, G]) => {
      const K = Math.min(...G.map((ee) => ee.x)), re = Math.max(...G.map((ee) => ee.x + ee.w)), Y = Math.min(...G.map((ee) => ee.y)), ne = Math.max(...G.map((ee) => ee.y + ee.h));
      return { zone: U, nodes: G, minX: K, maxX: re, minY: Y, maxY: ne, width: re - K };
    }).sort((U, G) => q(U.zone) - q(G.zone) || U.minY - G.minY || U.minX - G.minX || U.zone.localeCompare(G.zone)), I = [];
    for (const U of f) {
      const G = [ht, ...I.map((Y) => Y.x + Y.width + so)].filter((Y, ne, ee) => ee.indexOf(Y) === ne).sort((Y, ne) => Y - ne);
      let K = G[0];
      for (const Y of G) {
        const ne = Y + U.width;
        if (!I.some((xe) => {
          const Ne = Math.min(ne, xe.x + xe.width) > Math.max(Y, xe.x), qe = Math.min(U.maxY, xe.y1) > Math.max(U.minY, xe.y0);
          return Ne && qe;
        })) {
          K = Y;
          break;
        }
      }
      const re = K - U.minX;
      for (const Y of U.nodes) Y.x += re;
      I.push({ x: K, y0: U.minY, y1: U.maxY, width: U.width });
    }
  }
  const Z = W, k = R.length ? Be.get(R[R.length - 1]) + he.get(R[R.length - 1]) + ht : ht * 2, A = o ? k : Z, w = o ? Z : k, V = new Map(e.zones.map((b) => [b.id, b])), X = /* @__PURE__ */ new Map();
  for (const b of e.zones) {
    b.parent && V.has(b.parent) && X.set(b.parent, [...X.get(b.parent) ?? [], b.id]);
    for (const M of b.resolvedContains ?? [])
      M.type === "zone" && X.set(b.id, [...X.get(b.id) ?? [], M.id]);
  }
  for (const [b, M] of X)
    X.set(b, [...new Set(M)]);
  const Ee = (b) => {
    const M = V.get(b), q = ((M == null ? void 0 : M.resolvedContains) ?? []).filter((I) => I.type === "node").map((I) => I.id), f = ((M == null ? void 0 : M.contains) ?? []).filter((I) => S.has(I));
    return [.../* @__PURE__ */ new Set([...q, ...f])];
  }, _e = /* @__PURE__ */ new Map(), Pe = /* @__PURE__ */ new Set(), be = (b, M = /* @__PURE__ */ new Set()) => {
    const q = V.get(b);
    return !(q != null && q.parent) || !V.has(q.parent) || M.has(b) ? 0 : (M.add(b), be(q.parent, M) + 1);
  }, Te = (b) => {
    if (_e.has(b)) return _e.get(b);
    if (Pe.has(b)) return;
    const M = V.get(b);
    if (!M) return;
    Pe.add(b);
    const q = Ee(b).map((ee) => S.get(ee)).filter((ee) => !!ee), f = (X.get(b) ?? []).map((ee) => Te(ee)).filter((ee) => !!ee), I = [
      ...q.map((ee) => ({ x: ee.x, y: ee.y, w: ee.w, h: ee.h, z: ee.z, nodeIds: [ee.id] })),
      ...f.map((ee) => ({ x: ee.x, y: ee.y, w: ee.w, h: ee.h, z: ee.z, nodeIds: ee.nodeIds }))
    ];
    if (Pe.delete(b), I.length === 0) return;
    const U = Math.min(...I.map((ee) => ee.x)) - Nt, G = Math.min(...I.map((ee) => ee.y)) - lo, K = Math.max(...I.map((ee) => ee.x + ee.w)) + Nt, re = Math.max(...I.map((ee) => ee.y + ee.h)) + Nt, Y = [...new Set(I.flatMap((ee) => ee.nodeIds))], ne = {
      id: M.id,
      label: M.label ?? M.id,
      parent: M.parent,
      kind: M.kind,
      depth: be(M.id),
      x: U,
      y: G,
      z: Math.min(...I.map((ee) => ee.z)),
      w: K - U,
      h: re - G,
      nodeIds: Y
    };
    return _e.set(b, ne), ne;
  };
  for (const b of e.zones) Te(b.id);
  const Fe = [..._e.values()].sort((b, M) => (b.depth ?? 0) - (M.depth ?? 0) || b.id.localeCompare(M.id)), De = new Map(e.boundaries.map((b) => [b.id, b])), ke = /* @__PURE__ */ new Map();
  for (const b of e.boundaries)
    for (const M of b.resolvedContains ?? [])
      M.type === "boundary" && ke.set(b.id, [...ke.get(b.id) ?? [], M.id]);
  const Le = (b, M = /* @__PURE__ */ new Set()) => {
    if (M.has(b)) return 0;
    M.add(b);
    const q = [...ke.entries()].filter(([, f]) => f.includes(b)).map(([f]) => f);
    return q.length === 0 ? 0 : Math.max(...q.map((f) => Le(f, new Set(M)) + 1));
  }, Ve = (b) => {
    var f;
    const M = De.get(b);
    if (!M) return [];
    const q = [];
    for (const I of M.resolvedContains ?? [])
      I.type === "node" && S.has(I.id) && q.push(I.id), I.type === "zone" && _e.has(I.id) && q.push(...((f = _e.get(I.id)) == null ? void 0 : f.nodeIds) ?? []);
    return q;
  }, Ue = /* @__PURE__ */ new Map(), rt = /* @__PURE__ */ new Set(), it = (b) => {
    if (Ue.has(b)) return Ue.get(b);
    if (rt.has(b)) return;
    const M = De.get(b);
    if (!M) return;
    rt.add(b);
    const q = Ve(b).map((ne) => S.get(ne)).filter((ne) => !!ne), f = (ke.get(b) ?? []).map((ne) => it(ne)).filter((ne) => !!ne), I = [
      ...q.map((ne) => ({ x: ne.x, y: ne.y, w: ne.w, h: ne.h, z: ne.z })),
      ...f.map((ne) => ({ x: ne.x, y: ne.y, w: ne.w, h: ne.h, z: ne.z }))
    ];
    if (rt.delete(b), I.length === 0) return;
    const U = Math.min(...I.map((ne) => ne.x)) - Nt, G = Math.min(...I.map((ne) => ne.y)) - lo, K = Math.max(...I.map((ne) => ne.x + ne.w)) + Nt, re = Math.max(...I.map((ne) => ne.y + ne.h)) + Nt, Y = {
      id: M.id,
      label: M.label ?? M.id,
      kind: M.kind,
      depth: Le(M.id),
      x: U,
      y: G,
      z: Math.min(...I.map((ne) => ne.z)),
      w: K - U,
      h: re - G
    };
    return Ue.set(b, Y), Y;
  };
  for (const b of e.boundaries) it(b.id);
  const ue = [...Ue.values()].sort((b, M) => (b.depth ?? 0) - (M.depth ?? 0) || b.id.localeCompare(M.id)), Oe = nn(), je = new Map(e.nodes.map((b) => [b.id, $e.get(P(b))])), Ge = zi(m, S, H, R, Be, he, o, je), He = nn();
  $i(Ge, [...S.values()]);
  const ct = nn();
  Xo = {
    totalMs: ct - n,
    placementMs: Oe - n,
    routeMs: He - Oe,
    labelMs: ct - He
  };
  const at = Math.max(1, new Set([...S.values()].map((b) => b.z)).size), Me = [
    ...[...S.values()].flatMap((b) => [{ x: b.x, y: b.y }, { x: b.x + b.w, y: b.y + b.h }]),
    ...Fe.flatMap((b) => [{ x: b.x, y: b.y }, { x: b.x + b.w, y: b.y + b.h }]),
    ...ue.flatMap((b) => [{ x: b.x, y: b.y }, { x: b.x + b.w, y: b.y + b.h }]),
    ...Ge.flatMap((b) => [...b.points, b.labelAt])
  ], Re = Math.min(...Me.map((b) => b.x)), Je = Math.min(...Me.map((b) => b.y)), ut = Math.max(A, ...Me.map((b) => b.x)), st = Math.max(w, ...Me.map((b) => b.y)), lt = Re < ht ? ht - Re : 0, ft = Je < ht ? ht - Je : 0;
  if (lt || ft) {
    for (const b of S.values())
      b.x += lt, b.y += ft;
    for (const b of Fe)
      b.x += lt, b.y += ft;
    for (const b of ue)
      b.x += lt, b.y += ft;
    for (const b of Ge)
      b.points = b.points.map((M) => ({ x: M.x + lt, y: M.y + ft })), b.labelAt = { x: b.labelAt.x + lt, y: b.labelAt.y + ft };
  }
  const i = Math.max(A + lt, ut + lt + ht), F = Math.max(w + ft, st + ft + ht);
  return {
    direction: r,
    width: Math.max(i, ht * 2),
    height: Math.max(F, ht * 2),
    depth: at,
    nodes: [...S.values()],
    zones: Fe,
    boundaries: ue,
    edges: Ge
  };
}
function yt(e, t, n) {
  return n ? { x: e, y: t } : { x: t, y: e };
}
const Ei = 6.5, Ci = 8, fo = 18;
function ho(e, t, n = "h") {
  const r = e.length * Ei + Ci, o = n === "v" ? t.x - 2 : t.x - r / 2;
  return { x0: o, x1: o + r, y0: t.y - fo / 2, y1: t.y + fo / 2 };
}
function In(e, t) {
  return { x0: e.x0 - t, x1: e.x1 + t, y0: e.y0 - t, y1: e.y1 + t };
}
function Ii(e, t) {
  const n = Math.min(e.x1, t.x1) - Math.max(e.x0, t.x0), r = Math.min(e.y1, t.y1) - Math.max(e.y0, t.y0);
  return n > 0 && r > 0 ? n * r : 0;
}
function go(e, t) {
  return e.x >= t.x0 && e.x <= t.x1 && e.y >= t.y0 && e.y <= t.y1;
}
function on(e, t, n) {
  return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x);
}
function rn(e, t, n, r) {
  const o = on(e, t, n), a = on(e, t, r), s = on(n, r, e), d = on(n, r, t);
  return o * a <= 0 && s * d <= 0;
}
function Li(e, t, n) {
  if (go(e, n) || go(t, n)) return !0;
  if (Math.max(e.x, t.x) < n.x0 || Math.min(e.x, t.x) > n.x1 || Math.max(e.y, t.y) < n.y0 || Math.min(e.y, t.y) > n.y1) return !1;
  const r = { x: n.x0, y: n.y0 }, o = { x: n.x1, y: n.y0 }, a = { x: n.x1, y: n.y1 }, s = { x: n.x0, y: n.y1 };
  return rn(e, t, r, o) || rn(e, t, o, a) || rn(e, t, a, s) || rn(e, t, s, r);
}
function $i(e, t) {
  const n = t.map((a) => In({ x0: a.x, x1: a.x + a.w, y0: a.y, y1: a.y + a.h }, 8)), r = e.flatMap((a) => a.points.slice(0, -1).map((s, d) => [s, a.points[d + 1]])), o = [...e].filter((a) => a.label).sort((a, s) => s.label.length - a.label.length);
  for (const a of o) {
    const s = a.label, d = Fn(a.points), l = d.orient, m = (l === "h" ? [{ x: 0, y: -14 }, { x: 0, y: 18 }, { x: 0, y: -34 }, { x: 0, y: 38 }] : [{ x: 14, y: 0 }, { x: -52, y: 0 }, { x: 34, y: 0 }, { x: -72, y: 0 }]).map((g) => ({ ...g, orient: l }));
    for (const g of [48, 78, 112, 150, 196, 250])
      m.push(
        { x: 0, y: -g, orient: "h" },
        { x: 0, y: g, orient: "h" },
        { x: -g, y: 0, orient: "h" },
        { x: g, y: 0, orient: "h" },
        { x: -g, y: -g / 2, orient: "h" },
        { x: g, y: -g / 2, orient: "h" },
        { x: -g, y: g / 2, orient: "h" },
        { x: g, y: g / 2, orient: "h" },
        { x: g / 2, y: 0, orient: "v" },
        { x: -g, y: 0, orient: "v" },
        { x: g / 2, y: -g / 2, orient: "v" },
        { x: g / 2, y: g / 2, orient: "v" }
      );
    let h = { at: a.labelAt, orient: l, score: Number.POSITIVE_INFINITY };
    for (const g of m) {
      const v = { x: d.x + g.x, y: d.y + g.y }, E = In(ho(s, v, g.orient), 3), O = n.reduce((R, oe) => R + Ii(E, oe), 0), H = r.reduce((R, [oe, P]) => R + (Li(oe, P, E) ? 1 : 0), 0), C = Math.abs(g.x) + Math.abs(g.y), _ = O * 20 + H * 900 + C;
      if (_ < h.score && (h = { at: v, orient: g.orient, score: _ }), _ === C) break;
    }
    a.labelAt = h.at, a.labelOrient = h.orient, n.push(In(ho(s, a.labelAt, a.labelOrient), 6));
  }
}
function Fn(e) {
  let t = { x: e[0].x, y: e[0].y, orient: "h" }, n = -1;
  for (let r = 0; r < e.length - 1; r++) {
    const o = e[r], a = e[r + 1], s = Math.abs(a.x - o.x), d = Math.abs(a.y - o.y), l = s + d;
    l > n && (n = l, t = { x: (o.x + a.x) / 2, y: (o.y + a.y) / 2, orient: s >= d ? "h" : "v" });
  }
  return t;
}
function pt(e) {
  const t = [e[0]];
  for (let n = 1; n < e.length; n++) {
    const r = e[n], o = t[t.length - 1];
    if (!(Math.abs(r.x - o.x) < 0.5 && Math.abs(r.y - o.y) < 0.5)) {
      if (t.length >= 2) {
        const a = t[t.length - 2];
        if (Math.abs(a.x - o.x) < 0.5 && Math.abs(o.x - r.x) < 0.5 || Math.abs(a.y - o.y) < 0.5 && Math.abs(o.y - r.y) < 0.5) {
          t[t.length - 1] = r;
          continue;
        }
      }
      t.push(r);
    }
  }
  return t;
}
function Dt(e, t, n) {
  const r = e.x + e.w / 2, o = e.y + e.h / 2, a = e.w / 2, s = e.h / 2, d = (p, m, h) => Math.min(h, Math.max(m, p)), l = (p) => Math.sqrt(Math.max(0, p));
  if (e.shape === "circle") {
    if (t === "left" || t === "right") {
      const h = d(n.y, e.y, e.y + e.h), g = a * l(1 - ((h - o) / s) ** 2);
      return { x: r + (t === "right" ? g : -g), y: h };
    }
    const p = d(n.x, e.x, e.x + e.w), m = s * l(1 - ((p - r) / a) ** 2);
    return { x: p, y: o + (t === "bottom" ? m : -m) };
  }
  if (e.shape === "diamond") {
    if (t === "left" || t === "right") {
      const h = d(n.y, e.y, e.y + e.h), g = a * Math.max(0, 1 - Math.abs(h - o) / s);
      return { x: r + (t === "right" ? g : -g), y: h };
    }
    const p = d(n.x, e.x, e.x + e.w), m = s * Math.max(0, 1 - Math.abs(p - r) / a);
    return { x: p, y: o + (t === "bottom" ? m : -m) };
  }
  if (e.shape === "database") {
    const p = Math.min(10, e.h / 6), m = e.y + p, h = e.y + e.h - p;
    if (t === "left" || t === "right") {
      const O = d(n.y, e.y, e.y + e.h);
      let H = t === "right" ? e.x + e.w : e.x;
      if (O < m) {
        const C = a * l(1 - ((O - m) / p) ** 2);
        H = r + (t === "right" ? C : -C);
      } else if (O > h) {
        const C = a * l(1 - ((O - h) / p) ** 2);
        H = r + (t === "right" ? C : -C);
      }
      return { x: H, y: O };
    }
    const g = d(n.x, e.x, e.x + e.w), v = t === "bottom" ? h : m, E = p * l(1 - ((g - r) / a) ** 2);
    return { x: g, y: v + (t === "bottom" ? E : -E) };
  }
  return t === "left" ? { x: e.x, y: d(n.y, e.y, e.y + e.h) } : t === "right" ? { x: e.x + e.w, y: d(n.y, e.y, e.y + e.h) } : t === "top" ? { x: d(n.x, e.x, e.x + e.w), y: e.y } : { x: d(n.x, e.x, e.x + e.w), y: e.y + e.h };
}
function zi(e, t, n, r, o, a, s, d) {
  var io;
  const l = new Map(r.map((c, u) => [c, u])), p = 6, m = 34, h = 14, g = (c) => {
    const u = t.get(c), y = s ? u.x : u.y, x = s ? u.w : u.h, $ = s ? u.y : u.x, z = s ? u.h : u.w;
    return { flowLow: y, flowHigh: y + x, flowSize: x, flowCenter: y + x / 2, crossLow: $, crossHigh: $ + z, crossSize: z, crossCenter: $ + z / 2 };
  }, v = (c) => s ? c === "fL" ? "left" : c === "fH" ? "right" : c === "cL" ? "top" : "bottom" : c === "fL" ? "top" : c === "fH" ? "bottom" : c === "cL" ? "left" : "right", E = (c) => {
    const u = t.get(c.node), y = Dt(u, v(c.face), yt(c.flow, c.cross, s));
    c.flow = s ? y.x : y.y, c.cross = s ? y.y : y.x;
  }, O = /* @__PURE__ */ new Map();
  for (const c of t.keys()) {
    const u = `${n.get(c)}|${d.get(c)}`;
    (O.get(u) ?? (O.set(u, []), O.get(u))).push({ id: c, cross: g(c).crossCenter });
  }
  const H = [], C = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), oe = (c, u) => c < u ? `${c}	${u}` : `${u}	${c}`;
  for (const c of e) {
    C.set(c.from, (C.get(c.from) ?? 0) + 1), C.set(c.to, (C.get(c.to) ?? 0) + 1);
    const u = oe(c.from, c.to);
    R.set(c.id, _.get(u) ?? 0), _.set(u, (_.get(u) ?? 0) + 1);
  }
  const P = (c) => (C.get(c) ?? 0) >= 6, T = (c) => c.from !== c.to && (_.get(oe(c.from, c.to)) ?? 0) > 1, le = /* @__PURE__ */ new Map(), Se = (c, u) => c === u ? 0 : c === "fL" && u === "fH" || c === "fH" && u === "fL" || c === "cL" && u === "cH" || c === "cH" && u === "cL" ? 2 : 1, $e = (c, u, y = ["fL", "fH", "cL", "cH"]) => {
    const x = g(c), $ = Math.max(x.flowSize, x.crossSize, 1), z = (j) => j === "fL" || j === "fH" ? x.crossSize : x.flowSize, N = y.map((j) => {
      const te = $ / Math.max(z(j), 1);
      return {
        face: j,
        score: (le.get(`${c}|${j}`) ?? 0) * 4 * te + Se(j, u) + te * 0.25
      };
    }).sort((j, te) => j.score - te.score || Se(j.face, u) - Se(te.face, u))[0].face;
    return le.set(`${c}|${N}`, (le.get(`${c}|${N}`) ?? 0) + 1), N;
  }, S = (c, u) => u % 2 === 0 ? c : c[0] === "f" ? c === "fH" ? "cH" : "cL" : c === "cH" ? "fH" : "fL", he = (c, u, y) => {
    if (c === "fL" || c === "fH") {
      const $ = y.crossCenter - u.crossCenter;
      return Math.abs($) < 0.5 ? y.flowCenter >= u.flowCenter ? "fL" : "fH" : $ >= 0 ? "cL" : "cH";
    }
    const x = y.flowCenter - u.flowCenter;
    return Math.abs(x) < 0.5 ? y.crossCenter >= u.crossCenter ? "cL" : "cH" : x >= 0 ? "fL" : "fH";
  }, Be = (c, u) => {
    const y = u.flowCenter - c.flowCenter, x = u.crossCenter - c.crossCenter, $ = y >= 0 ? "fH" : "fL", z = x >= 0 ? "cH" : "cL";
    return Math.abs(x) < 0.5 ? [$] : Math.abs(y) < 0.5 ? [z] : Math.abs(y) >= Math.abs(x) ? [$, z] : [z, $];
  }, Ie = (c, u) => {
    const y = g(c), x = {
      node: c,
      face: u,
      flow: u === "fL" ? y.flowLow : u === "fH" ? y.flowHigh : y.flowCenter,
      cross: u === "cL" ? y.crossLow : u === "cH" ? y.crossHigh : y.crossCenter
    };
    return E(x), x;
  }, B = (c, u, y) => {
    const x = g(c), $ = {
      node: c,
      face: u,
      flow: u === "fL" ? x.flowLow : u === "fH" ? x.flowHigh : x.flowLow + x.flowSize * y,
      cross: u === "cL" ? x.crossLow : u === "cH" ? x.crossHigh : x.crossLow + x.crossSize * y
    };
    return E($), $;
  }, D = (c, u) => {
    const y = yt(c.flow, c.cross, s), x = yt(u.flow, u.cross, s);
    return Math.abs(y.x - x.x) < 0.5 || Math.abs(y.y - x.y) < 0.5 ? [y, x] : c.face === "fL" || c.face === "fH" ? [y, { x: x.x, y: y.y }, x] : [y, { x: y.x, y: x.y }, x];
  }, W = (c) => c.reduce((u, y, x) => {
    if (x === 0) return 0;
    const $ = c[x - 1];
    return u + Math.abs(y.x - $.x) + Math.abs(y.y - $.y);
  }, 0), Z = (c) => Math.max(0, pt(c).length - 2), k = (c, u, y = 0.75) => {
    const x = c.x + c.w / 2, $ = c.y + c.h / 2, z = c.w / 2, N = c.h / 2;
    if (c.shape === "circle") return ((u.x - x) / z) ** 2 + ((u.y - $) / N) ** 2 < 1 - y / Math.max(z, N);
    if (c.shape === "diamond") return Math.abs(u.x - x) / z + Math.abs(u.y - $) / N < 1 - y / Math.max(z, N);
    if (c.shape === "database") {
      const j = Math.min(10, c.h / 6), te = c.y + j, de = c.y + c.h - j, ie = u.x > c.x + y && u.x < c.x + c.w - y && u.y >= te && u.y <= de, ce = ((u.x - x) / z) ** 2 + ((u.y - te) / j) ** 2 < 1 - y / Math.max(z, j), se = ((u.x - x) / z) ** 2 + ((u.y - de) / j) ** 2 < 1 - y / Math.max(z, j);
      return ie || ce || se;
    }
    return u.x > c.x + y && u.x < c.x + c.w - y && u.y > c.y + y && u.y < c.y + c.h - y;
  }, A = (c, u, y, x = 0.75) => {
    const $ = Math.abs(u.y - y.y) < 0.5, z = Math.abs(u.x - y.x) < 0.5;
    if (!$ && !z) {
      const ye = Math.max(Math.abs(y.x - u.x), Math.abs(y.y - u.y)), we = Math.max(2, Math.ceil(ye / 6));
      for (let Ce = 1; Ce < we; Ce++) {
        const Ye = Ce / we;
        if (k(c, { x: u.x + (y.x - u.x) * Ye, y: u.y + (y.y - u.y) * Ye }, x)) return !0;
      }
      return !1;
    }
    const N = $ ? Math.min(u.x, y.x) : Math.min(u.y, y.y), j = $ ? Math.max(u.x, y.x) : Math.max(u.y, y.y), te = $ ? u.y : u.x, de = c.x + c.w / 2, ie = c.y + c.h / 2, ce = c.w / 2, se = c.h / 2, L = (ye, we) => Math.min(j, we) - Math.max(N, ye) > 1e-6, Q = $ ? de : ie, me = $ ? ie : de, ae = $ ? ce : se, pe = $ ? se : ce;
    if (c.shape === "circle") {
      const we = 1 - x / Math.max(ce, se) - ((te - me) / pe) ** 2;
      if (we <= 0) return !1;
      const Ce = ae * Math.sqrt(we);
      return L(Q - Ce, Q + Ce);
    }
    if (c.shape === "diamond") {
      const we = 1 - x / Math.max(ce, se) - Math.abs(te - me) / pe;
      if (we <= 0) return !1;
      const Ce = ae * we;
      return L(Q - Ce, Q + Ce);
    }
    if (c.shape === "database") {
      const ye = Math.min(10, c.h / 6), we = c.y + ye, Ce = c.y + c.h - ye, Ye = 1 - x / Math.max(ce, ye);
      if ($) {
        if (te >= we && te <= Ce) return L(c.x + x, c.x + c.w - x);
        const Ke = te < we ? we : Ce, _t = Ye - ((te - Ke) / ye) ** 2;
        if (_t <= 0) return !1;
        const At = ce * Math.sqrt(_t);
        return L(de - At, de + At);
      }
      const Xe = Ye - ((te - de) / ce) ** 2, tt = Xe > 0 ? ye * Math.sqrt(Xe) : 0;
      return te > c.x + x && te < c.x + c.w - x ? L(we - tt, Ce + tt) : tt <= 0 ? !1 : L(we - tt, we + tt) || L(Ce - tt, Ce + tt);
    }
    return $ ? te <= c.y + x || te >= c.y + c.h - x ? !1 : L(c.x + x, c.x + c.w - x) : te <= c.x + x || te >= c.x + c.w - x ? !1 : L(c.y + x, c.y + c.h - x);
  }, w = (c, u, y) => {
    let x = 0;
    for (let $ = 0; $ < c.length - 1; $++) {
      const z = c[$], N = c[$ + 1];
      for (const j of t.values())
        j.id === u || j.id === y || A(j, z, N) && x++;
    }
    return x;
  }, V = (c, u, y) => {
    let z = 0;
    for (let N = 0; N < c.length - 1; N++) {
      const j = c[N], te = c[N + 1], de = Math.abs(j.y - te.y) < 0.5, ie = Math.abs(j.x - te.x) < 0.5;
      if (!(!de && !ie))
        for (const ce of t.values()) {
          const se = ce.id === u || ce.id === y, L = ce.id === u && N === 0 || ce.id === y && N === c.length - 2;
          if (de) {
            const Q = Math.min(j.x, te.x), me = Math.max(j.x, te.x), ae = Math.min(me, ce.x + ce.w) - Math.max(Q, ce.x);
            if (!se && ae > 1 && (Math.abs(j.y - ce.y) < 0.5 || Math.abs(j.y - (ce.y + ce.h)) < 0.5) && z++, se && !L) {
              const pe = Math.max(0, ce.x - me, Q - (ce.x + ce.w)), ye = Math.min(Math.abs(j.y - ce.y), Math.abs(j.y - (ce.y + ce.h)));
              pe <= 20 && ye < 8 && z++;
            }
          }
          if (ie) {
            const Q = Math.min(j.y, te.y), me = Math.max(j.y, te.y), ae = Math.min(me, ce.y + ce.h) - Math.max(Q, ce.y);
            if (!se && ae > 1 && (Math.abs(j.x - ce.x) < 0.5 || Math.abs(j.x - (ce.x + ce.w)) < 0.5) && z++, se && !L) {
              const pe = Math.max(0, ce.y - me, Q - (ce.y + ce.h)), ye = Math.min(Math.abs(j.x - ce.x), Math.abs(j.x - (ce.x + ce.w)));
              pe <= 20 && ye < 8 && z++;
            }
          }
        }
    }
    return z;
  }, X = /* @__PURE__ */ new Map(), Ee = (c, u, y) => {
    const x = `${c}|${u}`;
    (X.get(x) ?? (X.set(x, []), X.get(x))).push(y);
  };
  for (const c of e) {
    const u = g(c.from), y = g(c.to), x = d.get(c.from), $ = d.get(c.to), z = y.flowCenter >= u.flowCenter, N = y.crossCenter < u.crossCenter, j = T(c);
    let de = P(c.from) || P(c.to) || j ? "side" : x === $ ? "same" : Math.abs(x - $) === 1 ? "direct" : "trunk";
    if (de === "direct") {
      const me = O.get(`${n.get(c.from)}|${x}`) ?? [];
      (N ? me.some((pe) => pe.id !== c.from && pe.cross < u.crossCenter) : me.some((pe) => pe.id !== c.from && pe.cross > u.crossCenter)) && (de = "trunk");
    }
    let ie, ce, se;
    {
      const me = [...Be(u, y), "fL", "fH", "cL", "cH"].filter((Ce, Ye, Xe) => Xe.indexOf(Ce) === Ye), ae = R.get(c.id) ?? 0, pe = j ? S(me[0], ae) : me[0], ye = me.map((Ce) => {
        const Ye = he(Ce, u, y), Xe = D(Ie(c.from, Ce), Ie(c.to, Ye)), tt = w(Xe, c.from, c.to);
        return { face: Ce, hits: tt, length: W(Xe), cost: Se(Ce, pe) };
      }).sort((Ce, Ye) => Ce.hits - Ye.hits || Ce.length - Ye.length || Ce.cost - Ye.cost), we = ((io = ye[0]) == null ? void 0 : io.face) ?? me[0];
      ie = P(c.from) ? $e(c.from, we, ye.filter((Ce) => Ce.hits === ye[0].hits).map((Ce) => Ce.face)) : we, ce = he(ie, u, y), se = ie === "fL" || ie === "fH" ? N ? y.crossHigh + m : y.crossLow - m : z ? y.flowLow - m : y.flowHigh + m;
    }
    const L = {
      e: c,
      mode: de,
      forward: z,
      targetAbove: N,
      src: { node: c.from, face: ie, flow: 0, cross: 0 },
      dst: { node: c.to, face: ce, flow: 0, cross: 0 },
      trunk: (z ? u.flowHigh + y.flowLow : u.flowLow + y.flowHigh) / 2,
      channelCross: se
    }, Q = H.push(L) - 1;
    Ee(c.from, ie, { planIndex: Q, isSource: !0, sortKey: ie[0] === "f" ? y.crossCenter : y.flowCenter }), Ee(c.to, ce, { planIndex: Q, isSource: !1, sortKey: ce[0] === "f" ? u.crossCenter : u.flowCenter });
  }
  const _e = (c, u) => c === "cL" || c === "cH" ? u.flow : u.cross, Pe = (c, u) => {
    const y = H[u.planIndex], x = u.isSource ? y.dst : y.src;
    return _e(c, x);
  }, be = (c, u, y, x) => {
    const $ = g(c), z = u === "cL" || u === "cH", N = u === "fL" ? $.flowLow : u === "fH" ? $.flowHigh : u === "cL" ? $.crossLow : $.crossHigh, j = y.isSource ? H[y.planIndex].src : H[y.planIndex].dst;
    z ? (j.flow = x, j.cross = N) : (j.cross = x, j.flow = N);
  };
  for (let c = 0; c < 3; c++) {
    for (const [u, y] of X) {
      const x = u.lastIndexOf("|"), $ = u.slice(0, x), z = g($), N = u.slice(x + 1), j = N === "cL" || N === "cH", te = j ? z.flowLow : z.crossLow, de = j ? z.flowSize : z.crossSize, ie = Math.max(1, de - p * 2), ce = te + p, se = te + p + ie, L = (ae) => Math.min(se, Math.max(ce, ae));
      y.sort((ae, pe) => ae.sortKey - pe.sortKey || H[ae.planIndex].e.id.localeCompare(H[pe.planIndex].e.id) || Number(ae.isSource) - Number(pe.isSource));
      const Q = y.length, me = y.map(
        (ae, pe) => Q === 1 ? L(ae.sortKey) : ce + ie * (pe + 1) / (Q + 1)
      );
      y.forEach((ae, pe) => be($, N, ae, me[pe]));
    }
    for (const [u, y] of X) {
      const x = u.slice(u.lastIndexOf("|") + 1);
      for (const $ of y) $.sortKey = Pe(x, $);
    }
  }
  const Te = (c) => c === "fL" || c === "fH", Fe = (c, u, y) => {
    const x = g(c), $ = u.flatMap((ae) => (X.get(`${c}|${ae}`) ?? []).map((pe) => ({ ...pe, face: ae })));
    if ($.length <= 1) return;
    const z = y ? x.flowLow : x.crossLow, j = (y ? x.flowSize : x.crossSize) - p * 2, te = z + p, de = z + p + j, ie = (ae) => ae === "fL" ? x.flowLow : ae === "fH" ? x.flowHigh : ae === "cL" ? x.crossLow : x.crossHigh;
    $.sort((ae, pe) => ae.sortKey - pe.sortKey || ae.face.localeCompare(pe.face));
    const ce = $.length, se = Math.min(16, j / Math.max(1, ce - 1));
    let L = $.map((ae) => Math.min(de, Math.max(te, ae.sortKey)));
    for (let ae = 1; ae < L.length; ae++) L[ae] = Math.max(L[ae], L[ae - 1] + se);
    const Q = L[L.length - 1] - de;
    Q > 0 && (L = L.map((ae) => ae - Q));
    for (let ae = L.length - 2; ae >= 0; ae--) L[ae] = Math.min(L[ae], L[ae + 1] - se);
    const me = te - L[0];
    me > 0 && (L = L.map((ae) => ae + me)), (L[0] < te - 0.5 || L[L.length - 1] > de + 0.5) && (L = $.map((ae, pe) => te + j * pe / Math.max(1, ce - 1))), $.forEach((ae, pe) => {
      const ye = ae.isSource ? H[ae.planIndex].src : H[ae.planIndex].dst, we = ie(ae.face);
      y ? (ye.flow = L[pe], ye.cross = we) : (ye.cross = L[pe], ye.flow = we);
    });
  };
  for (const c of t.keys())
    Fe(c, ["fL", "fH"], !1), Fe(c, ["cL", "cH"], !0);
  for (const c of H)
    E(c.src), E(c.dst);
  (() => {
    const c = [];
    H.forEach((u, y) => {
      [u.src, u.dst].forEach((x, $) => {
        const z = g(x.node), N = Te(x.face) ? "cross" : "flow", j = N === "flow" ? z.flowLow : z.crossLow, te = N === "flow" ? z.flowSize : z.crossSize;
        c.push({
          key: `${y}:${$}:${u.e.id}`,
          edgeId: u.e.id,
          end: x,
          value: N === "flow" ? x.flow : x.cross,
          variable: N,
          min: j + p,
          max: j + te - p
        });
      });
    });
    for (let u = 0; u < 4; u++) {
      const y = /* @__PURE__ */ new Map();
      for (const $ of c) {
        $.value = $.variable === "flow" ? $.end.flow : $.end.cross;
        const z = `${$.end.node}|${$.end.face}|${$.variable}|${Math.round($.value * 2) / 2}`;
        (y.get(z) ?? (y.set(z, []), y.get(z))).push($);
      }
      let x = !1;
      for (const $ of y.values()) {
        if ($.length <= 1 || new Set($.map((N) => N.edgeId)).size <= 1) continue;
        $.sort((N, j) => N.key.localeCompare(j.key));
        const z = ($.length - 1) / 2;
        $.forEach((N, j) => {
          const te = Math.max(1, N.max - N.min), de = Math.min(10, te / Math.max(1, $.length - 1)), ie = Math.min(N.max, Math.max(N.min, N.value + (j - z) * de));
          Math.abs(ie - N.value) > 0.5 && (N.variable === "flow" ? N.end.flow = ie : N.end.cross = ie, E(N.end), x = !0);
        });
      }
      if (!x) break;
    }
  })();
  const ke = /* @__PURE__ */ new Map();
  H.forEach((c, u) => {
    if (c.mode === "direct" || c.mode === "side" || !c.forward) return;
    const y = l.get(n.get(c.e.from));
    y + 1 >= r.length || (ke.get(y) ?? (ke.set(y, []), ke.get(y))).push(u);
  });
  for (const [c, u] of ke) {
    const y = o.get(r[c]) + a.get(r[c]), x = o.get(r[c + 1]);
    u.sort((z, N) => H[z].src.cross - H[N].src.cross);
    const $ = u.length;
    u.forEach((z, N) => {
      H[z].trunk = y + (x - y) * (N + 1) / ($ + 1);
    });
  }
  const Le = /* @__PURE__ */ new Map();
  H.forEach((c, u) => {
    if (c.mode === "same" || c.mode === "side") return;
    const y = `${c.e.to}|${c.targetAbove ? "A" : "B"}`;
    (Le.get(y) ?? (Le.set(y, []), Le.get(y))).push(u);
  });
  for (const c of Le.values()) {
    c.sort((y, x) => g(H[y].e.from).crossCenter - g(H[x].e.from).crossCenter);
    const u = c.length;
    c.forEach((y, x) => {
      H[y].channelCross += (x - (u - 1) / 2) * h;
    });
  }
  const Ve = H.flatMap((c) => [
    { edgeId: c.e.id, flow: c.src.flow, cross: c.src.cross },
    { edgeId: c.e.id, flow: c.dst.flow, cross: c.dst.cross }
  ]), Ue = (c, u) => {
    let y = 0;
    const x = u.slice(1, -1);
    for (const $ of x) {
      const z = s ? $.x : $.y, N = s ? $.y : $.x;
      for (const j of Ve)
        j.edgeId !== c && Math.abs(z - j.flow) < 0.5 && Math.abs(N - j.cross) < 0.5 && (y += 1);
    }
    return y;
  }, rt = (c, u) => {
    const y = s ? u.x : u.y, x = s ? u.y : u.x;
    return Ve.some(
      ($) => $.edgeId !== c && Math.abs(y - $.flow) < 0.5 && Math.abs(x - $.cross) < 0.5
    );
  }, it = (c, u, y, x) => {
    let $ = x;
    const z = [12, -12, 24, -24, 36, -36, 48, -48];
    for (let N = 1; N < $.length - 1; N++) {
      const j = $[N - 1], te = $[N], de = $[N + 1];
      if (!rt(c, te)) continue;
      const ie = Math.abs(j.x - te.x) < 0.5, ce = Math.abs(j.y - te.y) < 0.5, se = Math.abs(de.x - te.x) < 0.5, L = Math.abs(de.y - te.y) < 0.5, Q = [];
      if (ie && L)
        for (const ae of z) {
          const pe = te.y + ae;
          Q.push([...$.slice(0, N), { x: te.x, y: pe }, { x: de.x, y: pe }, ...$.slice(N + 1)]);
        }
      else if (ce && se)
        for (const ae of z) {
          const pe = te.x + ae;
          Q.push([...$.slice(0, N), { x: pe, y: te.y }, { x: pe, y: de.y }, ...$.slice(N + 1)]);
        }
      const me = Q.filter((ae) => ae.slice(1, -1).every((pe) => !rt(c, pe))).map((ae) => ({ candidate: ae, hits: w(ae, u, y), length: W(ae) })).sort((ae, pe) => ae.hits - pe.hits || ae.length - pe.length)[0];
      me && me.hits === 0 && ($ = pt(me.candidate));
    }
    return $;
  }, ue = (c) => c === "left" ? { x: -1, y: 0 } : c === "right" ? { x: 1, y: 0 } : c === "top" ? { x: 0, y: -1 } : { x: 0, y: 1 }, Oe = (c, u, y) => Math.max(u, Math.min(y, c)), je = (c, u, y, x = 20, $ = h) => {
    const z = c.point, N = u.point, j = ue(c.side), te = ue(u.side), de = { x: z.x + j.x * x, y: z.y + j.y * x }, ie = { x: N.x + te.x * x, y: N.y + te.y * x }, ce = j.x !== 0, se = te.x !== 0, L = $ * 6, Q = (pe, ye) => ye > 0 ? [pe, pe + L] : [pe - L, pe], me = [];
    let ae;
    if (ce && se)
      if (c.side !== u.side)
        if (j.x * (N.x - z.x) > 0 && te.x * (z.x - N.x) > 0) {
          let ye = Math.max(Math.min(z.x, N.x), Math.min(de.x, ie.x)), we = Math.min(Math.max(z.x, N.x), Math.max(de.x, ie.x));
          ye > we && (ye = we = (z.x + N.x) / 2);
          const Ce = Math.min((we - ye) / 2, $ / 2), Ye = Oe((de.x + ie.x) / 2 + y.centered, ye + Ce, we - Ce);
          ae = [z, { x: Ye, y: z.y }, { x: Ye, y: N.y }, N], me.push({ axis: "v", index: 1, lo: ye + Ce, hi: we - Ce });
        } else {
          const ye = (z.y + N.y) / 2 + y.centered;
          ae = [z, de, { x: de.x, y: ye }, { x: ie.x, y: ye }, ie, N];
          const [we, Ce] = Q(de.x, j.x), [Ye, Xe] = Q(ie.x, te.x);
          me.push({ axis: "v", index: 1, lo: we, hi: Ce }), me.push({ axis: "h", index: 2, lo: ye - L, hi: ye + L }), me.push({ axis: "v", index: 3, lo: Ye, hi: Xe });
        }
      else {
        const pe = x + y.outward, ye = c.side === "right" ? Math.max(z.x, N.x) + pe : Math.min(z.x, N.x) - pe, we = c.side === "right" ? Math.max(z.x, N.x) + x : Math.min(z.x, N.x) - x;
        ae = [z, { x: ye, y: z.y }, { x: ye, y: N.y }, N], me.push({
          axis: "v",
          index: 1,
          lo: c.side === "right" ? we : ye - L,
          hi: c.side === "right" ? ye + L : we
        });
      }
    else if (!ce && !se)
      if (c.side !== u.side)
        if (j.y * (N.y - z.y) > 0 && te.y * (z.y - N.y) > 0) {
          let ye = Math.max(Math.min(z.y, N.y), Math.min(de.y, ie.y)), we = Math.min(Math.max(z.y, N.y), Math.max(de.y, ie.y));
          ye > we && (ye = we = (z.y + N.y) / 2);
          const Ce = Math.min((we - ye) / 2, $ / 2), Ye = Oe((de.y + ie.y) / 2 + y.centered, ye + Ce, we - Ce);
          ae = [z, { x: z.x, y: Ye }, { x: N.x, y: Ye }, N], me.push({ axis: "h", index: 1, lo: ye + Ce, hi: we - Ce });
        } else {
          const ye = (z.x + N.x) / 2 + y.centered;
          ae = [z, de, { x: ye, y: de.y }, { x: ye, y: ie.y }, ie, N];
          const [we, Ce] = Q(de.y, j.y), [Ye, Xe] = Q(ie.y, te.y);
          me.push({ axis: "h", index: 1, lo: we, hi: Ce }), me.push({ axis: "v", index: 2, lo: ye - L, hi: ye + L }), me.push({ axis: "h", index: 3, lo: Ye, hi: Xe });
        }
      else {
        const pe = x + y.outward, ye = c.side === "bottom" ? Math.max(z.y, N.y) + pe : Math.min(z.y, N.y) - pe, we = c.side === "bottom" ? Math.max(z.y, N.y) + x : Math.min(z.y, N.y) - x;
        ae = [z, { x: z.x, y: ye }, { x: N.x, y: ye }, N], me.push({
          axis: "h",
          index: 1,
          lo: c.side === "bottom" ? we : ye - L,
          hi: c.side === "bottom" ? ye + L : we
        });
      }
    else if (ce) {
      const pe = { x: N.x, y: z.y }, ye = j.x * (pe.x - z.x) >= x, we = te.y * (pe.y - N.y) >= x;
      if (ye && we)
        ae = [z, pe, N];
      else {
        ae = [z, de, { x: de.x, y: ie.y }, { x: N.x, y: ie.y }, N];
        const [Ce, Ye] = Q(de.x, j.x), [Xe, tt] = Q(ie.y, te.y);
        me.push({ axis: "v", index: 1, lo: Ce, hi: Ye }), me.push({ axis: "h", index: 2, lo: Xe, hi: tt });
      }
    } else {
      const pe = { x: z.x, y: N.y }, ye = j.y * (pe.y - z.y) >= x, we = te.x * (pe.x - N.x) >= x;
      if (ye && we)
        ae = [z, pe, N];
      else {
        ae = [z, de, { x: ie.x, y: de.y }, { x: ie.x, y: N.y }, N];
        const [Ce, Ye] = Q(de.y, j.y), [Xe, tt] = Q(ie.x, te.x);
        me.push({ axis: "h", index: 1, lo: Ce, hi: Ye }), me.push({ axis: "v", index: 2, lo: Xe, hi: tt });
      }
    }
    return { points: ae, channels: me };
  }, Ge = (c, u = h, y = 2) => {
    const x = u * 0.9;
    for (let $ = 0; $ < y; $++)
      for (const z of ["h", "v"]) {
        const N = [];
        for (const se of c)
          for (const L of se.channels) {
            if (L.axis !== z) continue;
            const Q = se.points[L.index], me = se.points[L.index + 1];
            !Q || !me || Math.abs(z === "h" ? me.x - Q.x : me.y - Q.y) < 1 || N.push({ record: se, channel: L });
          }
        const j = (se) => z === "h" ? se.record.points[se.channel.index].y : se.record.points[se.channel.index].x, te = (se) => {
          const L = se.record.points[se.channel.index], Q = se.record.points[se.channel.index + 1];
          return z === "h" ? [Math.min(L.x, Q.x), Math.max(L.x, Q.x)] : [Math.min(L.y, Q.y), Math.max(L.y, Q.y)];
        }, de = N.map((se, L) => L), ie = (se) => de[se] === se ? se : de[se] = ie(de[se]);
        for (let se = 0; se < N.length; se++)
          for (let L = se + 1; L < N.length; L++) {
            if (N[se].record === N[L].record || Math.abs(j(N[se]) - j(N[L])) >= x) continue;
            const [Q, me] = te(N[se]), [ae, pe] = te(N[L]);
            Math.min(me, pe) - Math.max(Q, ae) <= -(u * 2) || (de[ie(se)] = ie(L));
          }
        const ce = /* @__PURE__ */ new Map();
        for (let se = 0; se < N.length; se++) {
          const L = ie(se);
          (ce.get(L) ?? (ce.set(L, []), ce.get(L))).push(N[se]);
        }
        for (const se of ce.values()) {
          if (se.length < 2) continue;
          se.sort((Q, me) => j(Q) - j(me) || Q.record.id.localeCompare(me.record.id) || Q.channel.index - me.channel.index);
          const L = se.reduce((Q, me) => Q + j(me), 0) / se.length;
          se.forEach((Q, me) => {
            const ae = Oe(
              L + (me - (se.length - 1) / 2) * u,
              Q.channel.lo,
              Q.channel.hi
            ), pe = Q.channel.index;
            z === "h" ? (Q.record.points[pe].y = ae, Q.record.points[pe + 1].y = ae) : (Q.record.points[pe].x = ae, Q.record.points[pe + 1].x = ae);
          });
        }
      }
  }, He = (c) => {
    const u = oe(c.e.from, c.e.to), y = R.get(c.e.id) ?? 0, x = Math.max(1, _.get(u) ?? 1);
    return {
      centered: (y - (x - 1) / 2) * h,
      outward: y * h
    };
  }, ct = (c, u, y, x, $ = He(c)) => {
    const z = je(
      { point: yt(y.flow, y.cross, s), side: v(y.face) },
      { point: yt(x.flow, x.cross, s), side: v(x.face) },
      $
    );
    return { id: c.e.id, planIndex: u, src: y, dst: x, points: z.points, channels: z.channels };
  }, at = (c, u) => {
    const y = He(c), x = ct(c, u, c.src, c.dst, y), $ = pt(x.points);
    if ($.length <= 4 && w($, c.e.from, c.e.to) === 0 && V($, c.e.from, c.e.to) === 0)
      return x;
    const z = g(c.e.from), N = g(c.e.to), j = [.../* @__PURE__ */ new Set([c.src.face, ...Be(z, N), "fL", "fH", "cL", "cH"])], te = [0.18, 0.34, 0.5, 0.66, 0.82], de = [x].map((ce) => {
      const se = pt(ce.points);
      return {
        ...ce,
        points: se,
        hits: w(se, c.e.from, c.e.to),
        border: V(se, c.e.from, c.e.to),
        bends: Z(se),
        len: W(se),
        score: 0
      };
    });
    for (const ce of j) {
      const se = he(ce, z, N), L = [.../* @__PURE__ */ new Set([se, c.dst.face, "fL", "fH", "cL", "cH"])];
      for (const Q of L)
        for (const me of te)
          for (const ae of te) {
            const pe = B(c.e.from, ce, me), ye = B(c.e.to, Q, ae), we = ct(c, u, pe, ye, y), Ce = pt(we.points), Ye = w(Ce, c.e.from, c.e.to), Xe = V(Ce, c.e.from, c.e.to), tt = Z(Ce), Ke = W(Ce), _t = Math.abs(pe.flow - c.src.flow) + Math.abs(pe.cross - c.src.cross) + Math.abs(ye.flow - c.dst.flow) + Math.abs(ye.cross - c.dst.cross), At = Se(ce, c.src.face) + Se(Q, se) + Math.abs(me - 0.5) + Math.abs(ae - 0.5);
            de.push({
              ...we,
              points: Ce,
              hits: Ye,
              border: Xe,
              bends: tt,
              len: Ke,
              score: Ye * 1e6 + Xe * 1e5 + tt * 8e3 + Ke + At * 220 + _t * 0.12
            });
          }
    }
    const ie = de.sort(
      (ce, se) => ce.hits - se.hits || ce.border - se.border || ce.bends - se.bends || ce.len - se.len || ce.score - se.score
    )[0];
    return c.src = ie.src, c.dst = ie.dst, { id: ie.id, planIndex: ie.planIndex, points: ie.points, channels: ie.channels };
  }, Me = H.map((c, u) => at(c, u));
  Ge(Me);
  const Re = new Map(Me.map((c) => [c.planIndex, pt(c.points)])), Je = [...t.values()].reduce(
    (c, u) => ({
      x0: Math.min(c.x0, u.x),
      x1: Math.max(c.x1, u.x + u.w),
      y0: Math.min(c.y0, u.y),
      y1: Math.max(c.y1, u.y + u.h)
    }),
    { x0: Number.POSITIVE_INFINITY, x1: Number.NEGATIVE_INFINITY, y0: Number.POSITIVE_INFINITY, y1: Number.NEGATIVE_INFINITY }
  ), ut = (c, u) => {
    const y = yt(c.flow, c.cross, s), x = yt(u.flow, u.cross, s), $ = c.face === "fL" || c.face === "fH", z = u.face === "fL" || u.face === "fH", N = c.face === "fL" || u.face === "fL" ? Je.x0 - 48 : Je.x1 + 48, j = c.face === "cL" || u.face === "cL" ? Je.y0 - 48 : Je.y1 + 48;
    return pt($ && z ? [y, { x: N, y: y.y }, { x: N, y: x.y }, x] : $ && !z ? [y, { x: N, y: y.y }, { x: N, y: j }, { x: x.x, y: j }, x] : !$ && z ? [y, { x: y.x, y: j }, { x: N, y: j }, { x: N, y: x.y }, x] : [y, { x: y.x, y: j }, { x: x.x, y: j }, x]);
  }, st = H.map((c, u) => {
    const y = Re.get(u) ?? pt([
      yt(c.src.flow, c.src.cross, s),
      yt(c.dst.flow, c.dst.cross, s)
    ]), x = w(y, c.e.from, c.e.to) > 0 ? [
      {
        route: ut(c.src, c.dst),
        hits: w(ut(c.src, c.dst), c.e.from, c.e.to),
        len: W(ut(c.src, c.dst)),
        targetFace: c.dst.face,
        cost: 0
      },
      ...["fL", "fH", "cL", "cH"].flatMap(
        (j) => ["fL", "fH", "cL", "cH"].flatMap(
          (te) => [0.08, 0.25, 0.5, 0.75, 0.92].flatMap(
            (de) => [0.08, 0.25, 0.5, 0.75, 0.92].map((ie) => {
              const ce = B(c.e.from, j, de), se = B(c.e.to, te, ie), L = ut(ce, se), Q = he(j, g(c.e.from), g(c.e.to));
              return {
                route: L,
                hits: w(L, c.e.from, c.e.to),
                len: W(L),
                targetFace: te,
                cost: Se(j, c.src.face) + Se(te, Q) + Math.abs(de - 0.5) + Math.abs(ie - 0.5)
              };
            })
          )
        )
      )
    ].map((j) => ({
      ...j,
      border: V(j.route, c.e.from, c.e.to),
      conflict: Ue(c.e.id, j.route)
    })).sort((j, te) => {
      const de = (ie) => ie === "cH" ? 0 : ie === "fH" ? 1 : ie === "fL" ? 2 : 3;
      return j.hits - te.hits || j.border - te.border || Z(j.route) - Z(te.route) || j.len - te.len || j.conflict - te.conflict || j.cost - te.cost || de(j.targetFace) - de(te.targetFace);
    })[0].route : y, $ = it(c.e.id, c.e.from, c.e.to, x), z = Fn($), N = z.orient === "h" ? { x: z.x, y: z.y - 11 } : { x: z.x + 8, y: z.y };
    return { plan: c, edge: { id: c.e.id, from: c.e.from, to: c.e.to, label: c.e.label, points: $, labelAt: N, labelOrient: z.orient } };
  }), lt = (c, u, y) => {
    const x = t.get(c), $ = y.x - u.x, z = y.y - u.y;
    if (s) {
      if (Math.abs($) > Math.abs(z) && Math.abs($) > 0.5) return $ < 0 ? "fL" : "fH";
      if (Math.abs(z) > 0.5) return z < 0 ? "cL" : "cH";
    } else {
      if (Math.abs(z) > Math.abs($) && Math.abs(z) > 0.5) return z < 0 ? "fL" : "fH";
      if (Math.abs($) > 0.5) return $ < 0 ? "cL" : "cH";
    }
    const N = (te) => {
      const de = v(te);
      return Math.abs(de === "left" ? u.x - x.x : de === "right" ? u.x - (x.x + x.w) : de === "top" ? u.y - x.y : u.y - (x.y + x.h));
    };
    return ["fL", "fH", "cL", "cH"].map((te) => ({ face: te, distance: N(te) })).sort((te, de) => te.distance - de.distance)[0].face;
  }, ft = (c, u) => c === "cL" || c === "cH" ? s ? u.x : u.y : s ? u.y : u.x, i = (c) => c.pointIndex === 0 ? { pointIndex: 0, adjacentIndex: 1 } : { pointIndex: c.edge.points.length - 1, adjacentIndex: c.edge.points.length - 2 }, F = [];
  for (const c of st) {
    const u = c.edge.points;
    if (u.length < 2) continue;
    const y = lt(c.plan.e.from, u[0], u[1]), x = lt(c.plan.e.to, u[u.length - 1], u[u.length - 2]);
    F.push({
      edge: c.edge,
      pointIndex: 0,
      adjacentIndex: 1,
      nodeId: c.plan.e.from,
      face: y,
      sortKey: ft(y, u[1])
    }), F.push({
      edge: c.edge,
      pointIndex: u.length - 1,
      adjacentIndex: u.length - 2,
      nodeId: c.plan.e.to,
      face: x,
      sortKey: ft(x, u[u.length - 2])
    });
  }
  const J = /* @__PURE__ */ new Map();
  for (const c of F)
    (J.get(`${c.nodeId}|${c.face}`) ?? (J.set(`${c.nodeId}|${c.face}`, []), J.get(`${c.nodeId}|${c.face}`))).push(c);
  for (const c of J.values()) {
    if (c.length <= 1) continue;
    const u = c[0].face, y = t.get(c[0].nodeId), x = u === "cL" || u === "cH", $ = x ? s ? y.x : y.y : s ? y.y : y.x, z = x ? s ? y.w : y.h : s ? y.h : y.w, N = $ + p, j = $ + z - p, te = Math.max(1, j - N);
    c.sort((L, Q) => L.sortKey - Q.sortKey || L.edge.id.localeCompare(Q.edge.id));
    const de = Math.min(18, te / Math.max(1, c.length - 1));
    let ie = c.map((L, Q) => {
      const me = N + te * (Q + 1) / (c.length + 1);
      return Math.min(j, Math.max(N, me));
    });
    for (let L = 1; L < ie.length; L++) ie[L] = Math.max(ie[L], ie[L - 1] + de);
    const ce = ie[ie.length - 1] - j;
    ce > 0 && (ie = ie.map((L) => L - ce));
    for (let L = ie.length - 2; L >= 0; L--) ie[L] = Math.min(ie[L], ie[L + 1] - de);
    const se = N - ie[0];
    se > 0 && (ie = ie.map((L) => L + se)), c.forEach((L, Q) => {
      const me = L.edge.points.map((Xe) => ({ ...Xe }));
      if (me.length < 2) return;
      const { pointIndex: ae, adjacentIndex: pe } = i(L), ye = me[ae], we = x ? s ? ye.x : ye.y : s ? ye.y : ye.x, Ce = (Q - (c.length - 1) / 2) * Math.max(de, 6), Ye = [
        ie[Q],
        we + Ce,
        we - Ce,
        we - 6,
        we + 6,
        we - 12,
        we + 12,
        we - 18,
        we + 18,
        we - 30,
        we + 30
      ].map((Xe) => Math.min(j, Math.max(N, Xe)));
      for (const Xe of [...new Set(Ye.map((tt) => Math.round(tt * 10) / 10))]) {
        L.edge.points = me.map((En) => ({ ...En }));
        const tt = {
          node: L.nodeId,
          face: L.face,
          flow: x ? Xe : L.face === "fL" ? g(L.nodeId).flowLow : L.face === "fH" ? g(L.nodeId).flowHigh : g(L.nodeId).flowCenter,
          cross: x ? L.face === "cL" ? g(L.nodeId).crossLow : L.face === "cH" ? g(L.nodeId).crossHigh : g(L.nodeId).crossCenter : Xe
        };
        E(tt);
        const Ke = yt(tt.flow, tt.cross, s), _t = L.edge.points[pe], At = L.edge.points[ae];
        L.edge.points[ae] = Ke, Math.abs(_t.x - At.x) < 0.5 && (_t.x = Ke.x), Math.abs(_t.y - At.y) < 0.5 && (_t.y = Ke.y);
        const Gt = pt(L.edge.points);
        if (w(Gt, L.edge.from, L.edge.to) === 0 && V(Gt, L.edge.from, L.edge.to) === 0) {
          L.edge.points = Gt;
          return;
        }
      }
      L.edge.points = me;
    });
  }
  const b = (c, u, y, x = !0) => {
    const $ = c.edge.points.map((we) => ({ ...we })), z = t.get(c.nodeId), N = u === "cL" || u === "cH", j = N ? s ? z.x : z.y : s ? z.y : z.x, te = N ? s ? z.w : z.h : s ? z.h : z.w, de = j + p, ie = j + te - p, ce = Math.min(ie, Math.max(de, y)), se = {
      node: c.nodeId,
      face: u,
      flow: N ? ce : u === "fL" ? g(c.nodeId).flowLow : u === "fH" ? g(c.nodeId).flowHigh : g(c.nodeId).flowCenter,
      cross: N ? u === "cL" ? g(c.nodeId).crossLow : u === "cH" ? g(c.nodeId).crossHigh : g(c.nodeId).crossCenter : ce
    };
    E(se);
    const L = yt(se.flow, se.cross, s);
    if (c.edge.points.length < 2) return !1;
    const { pointIndex: Q, adjacentIndex: me } = i(c), ae = c.edge.points[me], pe = c.edge.points[Q];
    c.edge.points[Q] = L, Math.abs(ae.x - pe.x) < 0.5 && (ae.x = L.x), Math.abs(ae.y - pe.y) < 0.5 && (ae.y = L.y);
    const ye = pt(c.edge.points);
    return !x || w(ye, c.edge.from, c.edge.to) === 0 && V(ye, c.edge.from, c.edge.to) === 0 ? (c.edge.points = ye, !0) : (c.edge.points = $, !1);
  }, M = (c, u, y) => {
    const x = t.get(c), $ = v(y);
    return $ === "left" ? Math.abs(u.x - x.x) < 0.5 : $ === "right" ? Math.abs(u.x - (x.x + x.w)) < 0.5 : $ === "top" ? Math.abs(u.y - x.y) < 0.5 : Math.abs(u.y - (x.y + x.h)) < 0.5;
  };
  for (const c of F) {
    const u = i(c), y = c.edge.points[u.pointIndex], x = c.edge.points[u.adjacentIndex];
    if (!y || !x) continue;
    const $ = lt(c.nodeId, y, x);
    if (M(c.nodeId, y, $)) continue;
    const z = ft($, y);
    b(c, $, z, !1);
  }
  const q = /* @__PURE__ */ new Map();
  for (const c of F) {
    const u = i(c), y = c.edge.points[u.pointIndex], x = c.edge.points[u.adjacentIndex];
    if (!y || !x) continue;
    const $ = lt(c.nodeId, y, x), z = `${c.nodeId}|${$}|${Math.round(y.x * 2) / 2}|${Math.round(y.y * 2) / 2}`;
    (q.get(z) ?? (q.set(z, []), q.get(z))).push({ ...c, face: $ });
  }
  for (const c of q.values()) {
    if (c.length <= 1) continue;
    const u = c[0].face, y = t.get(c[0].nodeId), x = u === "cL" || u === "cH", $ = x ? s ? y.x : y.y : s ? y.y : y.x, z = x ? s ? y.w : y.h : s ? y.h : y.w, N = $ + p, j = $ + z - p, te = Math.max(1, j - N);
    c.sort((de, ie) => de.edge.id.localeCompare(ie.edge.id)).forEach((de, ie) => {
      const ce = N + te * (ie + 1) / (c.length + 1);
      b(de, u, ce);
    });
  }
  const f = () => st.flatMap((c) => {
    const u = c.edge.points;
    return [
      { edgeId: c.edge.id, x: u[0].x, y: u[0].y },
      { edgeId: c.edge.id, x: u[u.length - 1].x, y: u[u.length - 1].y }
    ];
  }), I = (c, u, y = f()) => {
    let x = 0;
    for (const $ of u.slice(1, -1))
      for (const z of y)
        z.edgeId !== c && Math.abs($.x - z.x) < 0.5 && Math.abs($.y - z.y) < 0.5 && x++;
    return x;
  }, U = (c, u, y) => y.some((x) => x.edgeId !== c && Math.abs(u.x - x.x) < 0.5 && Math.abs(u.y - x.y) < 0.5);
  for (const c of st) {
    const u = f();
    let y = c.edge.points;
    for (let x = 1; x < y.length - 1; x++) {
      const $ = y[x - 1], z = y[x], N = y[x + 1];
      if (!U(c.edge.id, z, u)) continue;
      const j = Math.abs($.x - z.x) < 0.5, te = Math.abs($.y - z.y) < 0.5, de = Math.abs(N.x - z.x) < 0.5, ie = Math.abs(N.y - z.y) < 0.5, ce = [];
      for (const L of [12, -12, 24, -24, 36, -36, 48, -48, 60, -60])
        if (j && ie) {
          const Q = z.y + L;
          ce.push([...y.slice(0, x), { x: z.x, y: Q }, { x: N.x, y: Q }, ...y.slice(x + 1)]);
        } else if (te && de) {
          const Q = z.x + L;
          ce.push([...y.slice(0, x), { x: Q, y: z.y }, { x: Q, y: N.y }, ...y.slice(x + 1)]);
        }
      const se = ce.map((L) => pt(L)).filter((L) => w(L, c.edge.from, c.edge.to) === 0 && V(L, c.edge.from, c.edge.to) === 0).sort(
        (L, Q) => I(c.edge.id, L, u) - I(c.edge.id, Q, u) || Z(L) - Z(Q) || W(L) - W(Q)
      )[0];
      se && I(c.edge.id, se, u) < I(c.edge.id, y, u) && (y = se, c.edge.points = se);
    }
  }
  const G = 8, K = (c) => ({
    x0: c.x - G,
    y0: c.y - G,
    x1: c.x + c.w + G,
    y1: c.y + c.h + G
  }), re = (c, u, y) => {
    const x = Math.abs(c.y - u.y) < 0.5, $ = Math.abs(c.x - u.x) < 0.5;
    if (x) {
      const z = Math.min(c.x, u.x), N = Math.max(c.x, u.x);
      return c.y > y.y0 && c.y < y.y1 && Math.min(N, y.x1) - Math.max(z, y.x0) > 0.5;
    }
    if ($) {
      const z = Math.min(c.y, u.y), N = Math.max(c.y, u.y);
      return c.x > y.x0 && c.x < y.x1 && Math.min(N, y.y1) - Math.max(z, y.y0) > 0.5;
    }
    return !0;
  }, Y = (c, u, y) => {
    let x = 0;
    for (let $ = 0; $ < c.length - 1; $++)
      for (const z of t.values())
        z.id === u || z.id === y || re(c[$], c[$ + 1], K(z)) && x++;
    return x;
  }, ne = (c, u) => {
    const y = xe(c, u), x = y === "left" || y === "right" ? u.y : u.x;
    return `${c}|${y}|${Math.round(x * 10) / 10}`;
  }, ee = (c, u) => {
    if (Y(c.points, c.from, c.to) === 0) return c.points;
    const y = ["fL", "fH", "cL", "cH"], x = [0.15, 0.32, 0.5, 0.68, 0.85], $ = (ge) => {
      const ze = /* @__PURE__ */ new Set();
      return ge.filter((Ze) => {
        const kt = `${Math.round(Ze.x * 10) / 10},${Math.round(Ze.y * 10) / 10}`;
        return ze.has(kt) ? !1 : (ze.add(kt), !0);
      });
    }, z = c.points[0], N = c.points[c.points.length - 1], j = $([
      z,
      ...y.flatMap((ge) => x.map((ze) => yt(B(c.from, ge, ze).flow, B(c.from, ge, ze).cross, s)))
    ]), te = $([
      N,
      ...y.flatMap((ge) => x.map((ze) => yt(B(c.to, ge, ze).flow, B(c.to, ge, ze).cross, s)))
    ]), de = [...t.values()].filter((ge) => ge.id !== c.from && ge.id !== c.to).map(K), ie = (ge, ze) => (Math.abs(ge.x - ze.x) < 0.5 || Math.abs(ge.y - ze.y) < 0.5) && de.every((Ze) => !re(ge, ze, Ze)), se = j.flatMap((ge) => te.flatMap((ze) => {
      const Ze = [];
      return (Math.abs(ge.x - ze.x) < 0.5 || Math.abs(ge.y - ze.y) < 0.5) && Ze.push([ge, ze]), Ze.push([ge, { x: ze.x, y: ge.y }, ze]), Ze.push([ge, { x: ge.x, y: ze.y }, ze]), Ze.map(pt);
    })).filter((ge) => ge.every((ze) => Number.isFinite(ze.x) && Number.isFinite(ze.y))).filter((ge) => ge.slice(0, -1).every((ze, Ze) => ie(ze, ge[Ze + 1]))).sort((ge, ze) => {
      const Ze = (nt) => Math.abs(nt[0].x - z.x) + Math.abs(nt[0].y - z.y) + Math.abs(nt[nt.length - 1].x - N.x) + Math.abs(nt[nt.length - 1].y - N.y), kt = (nt) => {
        if (!u) return 0;
        const dt = ne(c.from, nt[0]), Vt = ne(c.to, nt[nt.length - 1]);
        return ((u.get(dt) ?? 0) + (u.get(Vt) ?? 0)) * 1e4;
      };
      return kt(ge) - kt(ze) || Z(ge) - Z(ze) || W(ge) - W(ze) || Ze(ge) - Ze(ze);
    })[0];
    if (se) return se;
    const L = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set(), me = (ge) => {
      L.add(Math.round(ge.x * 10) / 10), Q.add(Math.round(ge.y * 10) / 10);
    };
    j.forEach(me), te.forEach(me);
    for (const ge of de)
      [ge.x0 - 12, ge.x1 + 12].forEach((ze) => L.add(Math.round(ze * 10) / 10)), [ge.y0 - 12, ge.y1 + 12].forEach((ze) => Q.add(Math.round(ze * 10) / 10));
    const ae = [...L].sort((ge, ze) => ge - ze), pe = [...Q].sort((ge, ze) => ge - ze), ye = (ge) => `${ge.x},${ge.y}`, we = ae.flatMap((ge) => pe.map((ze) => ({ x: ge, y: ze }))), Ce = new Set(j.map((ge) => ye({ x: Math.round(ge.x * 10) / 10, y: Math.round(ge.y * 10) / 10 }))), Ye = new Set(te.map((ge) => ye({ x: Math.round(ge.x * 10) / 10, y: Math.round(ge.y * 10) / 10 }))), Xe = /* @__PURE__ */ new Map(), tt = /* @__PURE__ */ new Map(), Ke = [], _t = (ge) => {
      Ke.push(ge);
      let ze = Ke.length - 1;
      for (; ze > 0; ) {
        const Ze = ze - 1 >> 1;
        if (Ke[Ze].cost <= Ke[ze].cost) break;
        [Ke[Ze], Ke[ze]] = [Ke[ze], Ke[Ze]], ze = Ze;
      }
    }, At = () => {
      const ge = Ke[0], ze = Ke.pop();
      if (Ke.length) {
        Ke[0] = ze;
        let Ze = 0;
        for (; ; ) {
          const kt = Ze * 2 + 1, nt = kt + 1;
          let dt = Ze;
          if (kt < Ke.length && Ke[kt].cost < Ke[dt].cost && (dt = kt), nt < Ke.length && Ke[nt].cost < Ke[dt].cost && (dt = nt), dt === Ze) break;
          [Ke[dt], Ke[Ze]] = [Ke[Ze], Ke[dt]], Ze = dt;
        }
      }
      return ge;
    }, Gt = new Map(ae.map((ge, ze) => [ge, ze])), En = new Map(pe.map((ge, ze) => [ge, ze]));
    for (const ge of we) {
      const ze = ye(ge);
      Ce.has(ze) && (Xe.set(ze, 0), _t({ key: ze, point: ge, cost: 0 }));
    }
    const ni = new Map(we.map((ge) => [ye(ge), ge]));
    for (; Ke.length; ) {
      const ge = At();
      if (ge.cost !== Xe.get(ge.key)) continue;
      if (Ye.has(ge.key)) {
        const nt = [];
        let dt = ge.key;
        for (; dt; )
          nt.push(ni.get(dt)), dt = tt.get(dt);
        return pt(nt.reverse());
      }
      const ze = Gt.get(ge.point.x) ?? ae.indexOf(ge.point.x), Ze = En.get(ge.point.y) ?? pe.indexOf(ge.point.y), kt = [
        ze > 0 ? { x: ae[ze - 1], y: ge.point.y } : void 0,
        ze < ae.length - 1 ? { x: ae[ze + 1], y: ge.point.y } : void 0,
        Ze > 0 ? { x: ge.point.x, y: pe[Ze - 1] } : void 0,
        Ze < pe.length - 1 ? { x: ge.point.x, y: pe[Ze + 1] } : void 0
      ].filter((nt) => !!nt);
      for (const nt of kt) {
        if (!ie(ge.point, nt)) continue;
        const dt = ye(nt), Vt = ge.cost + Math.abs(nt.x - ge.point.x) + Math.abs(nt.y - ge.point.y);
        Vt >= (Xe.get(dt) ?? Number.POSITIVE_INFINITY) || (Xe.set(dt, Vt), tt.set(dt, ge.key), _t({ key: dt, point: nt, cost: Vt }));
      }
    }
  };
  for (const c of st) {
    const u = ee(c.edge);
    u && Y(u, c.edge.from, c.edge.to) === 0 && (c.edge.points = u);
  }
  const xe = (c, u) => {
    const y = t.get(c);
    return [
      { side: "left", distance: Math.abs(u.x - y.x) },
      { side: "right", distance: Math.abs(u.x - (y.x + y.w)) },
      { side: "top", distance: Math.abs(u.y - y.y) },
      { side: "bottom", distance: Math.abs(u.y - (y.y + y.h)) }
    ].sort(($, z) => $.distance - z.distance)[0].side;
  }, Ne = (c, u, y) => {
    const x = t.get(c.nodeId), $ = u === "left" ? x.x : u === "right" ? x.x + x.w : Math.min(x.x + x.w - p, Math.max(x.x + p, y)), z = u === "top" ? x.y : u === "bottom" ? x.y + x.h : Math.min(x.y + x.h - p, Math.max(x.y + p, y)), N = Dt(x, u, { x: $, y: z });
    if (c.edge.points.length < 2) return;
    const { pointIndex: j, adjacentIndex: te } = i(c), de = c.edge.points[te], ie = c.edge.points[j];
    c.edge.points[j] = N, Math.abs(de.x - ie.x) < 0.5 && (de.x = N.x), Math.abs(de.y - ie.y) < 0.5 && (de.y = N.y), c.edge.points = pt(c.edge.points);
  }, qe = (c, u, y, x) => {
    if (x <= 1) return (c + u) / 2;
    const $ = Math.max(1, u - c);
    return c + $ * (y + 1) / (x + 1);
  }, et = () => {
    const c = [];
    for (const y of st) {
      const x = y.edge.points;
      x.length < 2 || (c.push({
        edge: y.edge,
        pointIndex: 0,
        adjacentIndex: 1,
        nodeId: y.plan.e.from,
        face: lt(y.plan.e.from, x[0], x[1]),
        sortKey: 0
      }), c.push({
        edge: y.edge,
        pointIndex: x.length - 1,
        adjacentIndex: x.length - 2,
        nodeId: y.plan.e.to,
        face: lt(y.plan.e.to, x[x.length - 1], x[x.length - 2]),
        sortKey: 0
      }));
    }
    const u = /* @__PURE__ */ new Map();
    for (const y of c) {
      const x = y.edge.points[i(y).pointIndex], $ = xe(y.nodeId, x), z = $ === "left" || $ === "right" ? x.y : x.x;
      y.sortKey = z, (u.get(`${y.nodeId}|${$}`) ?? (u.set(`${y.nodeId}|${$}`, []), u.get(`${y.nodeId}|${$}`))).push(y);
    }
    for (const [y, x] of u) {
      if (x.length <= 1) continue;
      const [$, z] = y.split("|"), N = t.get($), j = z, te = j === "left" || j === "right" ? N.y : N.x, de = j === "left" || j === "right" ? N.h : N.w, ie = te + p, ce = te + de - p;
      x.sort((L, Q) => L.sortKey - Q.sortKey || L.edge.id.localeCompare(Q.edge.id));
      const se = x.map((L, Q) => qe(ie, ce, Q, x.length));
      x.forEach((L, Q) => Ne(L, j, se[Q]));
    }
  };
  et();
  const jt = 10, Ct = (c, u, y = 14) => u === "left" ? { x: c.x - y, y: c.y } : u === "right" ? { x: c.x + y, y: c.y } : u === "top" ? { x: c.x, y: c.y - y } : { x: c.x, y: c.y + y }, It = (c, u) => Math.abs(c.x - u.x) + Math.abs(c.y - u.y), en = (c, u, y) => c === "left" || c === "right" ? Math.abs(u.y - y.y) < 0.5 : Math.abs(u.x - y.x) < 0.5, eo = (c, u, y) => c === "left" ? y.x <= u.x + 0.5 : c === "right" ? y.x >= u.x - 0.5 : c === "top" ? y.y <= u.y + 0.5 : y.y >= u.y - 0.5, Sn = (c, u) => {
    if (u.length < 2) return !1;
    const y = xe(c.from, u[0]), x = xe(c.to, u[u.length - 1]);
    return en(y, u[0], u[1]) && eo(y, u[0], u[1]) && It(u[0], u[1]) >= jt && en(x, u[u.length - 1], u[u.length - 2]) && eo(x, u[u.length - 1], u[u.length - 2]) && It(u[u.length - 1], u[u.length - 2]) >= jt;
  }, An = (c) => {
    let u = c.points.map((z) => ({ ...z }));
    if (u.length < 2) return u;
    const y = xe(c.from, u[0]);
    if (!en(y, u[0], u[1])) {
      const z = Ct(u[0], y), N = u[1], j = y === "left" || y === "right" ? { x: z.x, y: N.y } : { x: N.x, y: z.y };
      u = [u[0], z, j, ...u.slice(1)];
    }
    const x = u.length - 1, $ = xe(c.to, u[x]);
    if (!en($, u[x], u[x - 1])) {
      const z = u[x], N = Ct(z, $), j = u[x - 1], te = $ === "left" || $ === "right" ? { x: N.x, y: j.y } : { x: j.x, y: N.y };
      u = [...u.slice(0, x), te, N, z];
    }
    return pt(u);
  }, to = () => {
    const c = /* @__PURE__ */ new Map();
    for (const u of st) {
      u.edge.points = An(u.edge);
      const y = ee(u.edge, c);
      y && Y(y, u.edge.from, u.edge.to) === 0 && (u.edge.points = An({ ...u.edge, points: y }));
      const x = u.edge.points;
      if (x.length >= 2) {
        const $ = ne(u.edge.from, x[0]), z = ne(u.edge.to, x[x.length - 1]);
        c.set($, (c.get($) ?? 0) + 1), c.set(z, (c.get(z) ?? 0) + 1);
      }
    }
  };
  for (let c = 0; c < 3; c++)
    to(), et();
  to();
  const tn = (c, u, y) => st.some((x) => {
    if (x.edge.id === c) return !1;
    const $ = x.edge.points;
    return [
      { nodeId: x.edge.from, point: $[0] },
      { nodeId: x.edge.to, point: $[$.length - 1] }
    ].some(
      (N) => N.nodeId === u && Math.abs(N.point.x - y.x) < 0.5 && Math.abs(N.point.y - y.y) < 0.5
    );
  }), ti = (c) => {
    if (c.points.length <= 2) return;
    const u = t.get(c.from), y = t.get(c.to);
    if (!u || !y) return;
    const x = xe(c.from, c.points[0]), $ = xe(c.to, c.points[c.points.length - 1]), z = (x === "left" || x === "right") && ($ === "left" || $ === "right"), N = (x === "top" || x === "bottom") && ($ === "top" || $ === "bottom"), j = (ie, ce, se) => Math.min(se, Math.max(ce, ie)), te = [];
    if (z) {
      const ie = Math.max(u.y + p, y.y + p), ce = Math.min(u.y + u.h - p, y.y + y.h - p);
      if (ie <= ce) {
        const se = [
          c.points[0].y,
          c.points[c.points.length - 1].y,
          u.y + u.h / 2,
          y.y + y.h / 2
        ].map((L) => j(L, ie, ce));
        for (const L of [...new Set(se.map((Q) => Math.round(Q * 10) / 10))]) {
          const Q = Dt(u, x, { x: x === "left" ? u.x : u.x + u.w, y: L }), me = Dt(y, $, { x: $ === "left" ? y.x : y.x + y.w, y: L });
          te.push([Q, me]);
        }
      }
    } else if (N) {
      const ie = Math.max(u.x + p, y.x + p), ce = Math.min(u.x + u.w - p, y.x + y.w - p);
      if (ie <= ce) {
        const se = [
          c.points[0].x,
          c.points[c.points.length - 1].x,
          u.x + u.w / 2,
          y.x + y.w / 2
        ].map((L) => j(L, ie, ce));
        for (const L of [...new Set(se.map((Q) => Math.round(Q * 10) / 10))]) {
          const Q = Dt(u, x, { x: L, y: x === "top" ? u.y : u.y + u.h }), me = Dt(y, $, { x: L, y: $ === "top" ? y.y : y.y + y.h });
          te.push([Q, me]);
        }
      }
    }
    const de = te.filter(
      (ie) => Y(ie, c.from, c.to) === 0 && V(ie, c.from, c.to) === 0 && !tn(c.id, c.from, ie[0]) && !tn(c.id, c.to, ie[ie.length - 1])
    ).sort((ie, ce) => W(ie) - W(ce))[0];
    de && Z(de) < Z(c.points) && (c.points = de);
  };
  for (const c of st)
    ti(c.edge);
  const no = (c) => c.slice(0, -1).every((u, y) => {
    const x = c[y + 1];
    return Math.abs(u.x - x.x) < 0.5 || Math.abs(u.y - x.y) < 0.5;
  }), oo = (c) => {
    if (c.points.length < 2 || Sn(c, c.points) && Z(c.points) <= 2) return;
    const u = ["fL", "fH", "cL", "cH"], y = [0.15, 0.32, 0.5, 0.68, 0.85], x = c.points[0], $ = c.points[c.points.length - 1], z = (L) => {
      const Q = /* @__PURE__ */ new Set();
      return L.filter((me) => {
        const ae = `${Math.round(me.x * 10) / 10},${Math.round(me.y * 10) / 10}`;
        return Q.has(ae) ? !1 : (Q.add(ae), !0);
      });
    }, N = (L, Q) => z([
      Q,
      ...u.flatMap(
        (me) => y.map((ae) => {
          const pe = B(L, me, ae);
          return yt(pe.flow, pe.cross, s);
        })
      )
    ]), j = N(c.from, x), te = N(c.to, $), de = j.flatMap(
      (L) => te.flatMap((Q) => {
        const me = [], ae = xe(c.from, L), pe = xe(c.to, Q), ye = ae === "left" || ae === "right", we = pe === "left" || pe === "right";
        if ((Math.abs(L.x - Q.x) < 0.5 || Math.abs(L.y - Q.y) < 0.5) && me.push([L, Q]), me.push(
          [L, { x: Q.x, y: L.y }, Q],
          [L, { x: L.x, y: Q.y }, Q]
        ), ye && we) {
          const Ce = (L.x + Q.x) / 2;
          me.push([L, { x: Ce, y: L.y }, { x: Ce, y: Q.y }, Q]);
        } else if (!ye && !we) {
          const Ce = (L.y + Q.y) / 2;
          me.push([L, { x: L.x, y: Ce }, { x: Q.x, y: Ce }, Q]);
        }
        return me;
      })
    ), ie = (L) => Math.abs(L[0].x - x.x) + Math.abs(L[0].y - x.y) + Math.abs(L[L.length - 1].x - $.x) + Math.abs(L[L.length - 1].y - $.y), ce = (L) => (tn(c.id, c.from, L[0]) ? 1 : 0) + (tn(c.id, c.to, L[L.length - 1]) ? 1 : 0), se = de.map((L) => pt(L.map((Q) => ({ ...Q })))).filter((L) => L.length >= 2).filter((L) => L.every((Q) => Number.isFinite(Q.x) && Number.isFinite(Q.y))).filter(no).filter((L) => Sn(c, L)).filter((L) => Y(L, c.from, c.to) === 0).filter((L) => V(L, c.from, c.to) === 0).sort(
      (L, Q) => ce(L) - ce(Q) || Z(L) - Z(Q) || W(L) - W(Q) || ie(L) - ie(Q)
    )[0];
    se && (c.points = se);
  }, ro = (c) => {
    if (c.points.length <= 3) return;
    const u = c.points[0], y = c.points[c.points.length - 1], x = [];
    (Math.abs(u.x - y.x) < 0.5 || Math.abs(u.y - y.y) < 0.5) && x.push([u, y]), x.push(
      [u, { x: y.x, y: u.y }, y],
      [u, { x: u.x, y: y.y }, y]
    );
    const $ = Z(c.points), z = W(c.points), N = x.map((j) => pt(j.map((te) => ({ ...te })))).filter((j) => j.length >= 2).filter((j) => j.every((te) => Number.isFinite(te.x) && Number.isFinite(te.y))).filter(no).filter((j) => Sn(c, j)).filter((j) => Y(j, c.from, c.to) === 0).filter((j) => V(j, c.from, c.to) === 0).filter((j) => {
      const te = Z(j);
      return te < $ || te === $ && W(j) < z;
    }).sort(
      (j, te) => Z(j) - Z(te) || W(j) - W(te)
    )[0];
    N && (c.points = N);
  };
  for (const c of st)
    oo(c.edge), ro(c.edge);
  for (const c of st)
    c.edge.points = An(c.edge);
  et();
  for (const c of st)
    oo(c.edge);
  et();
  for (const c of st)
    ro(c.edge);
  return st.map((c) => {
    const u = Fn(c.edge.points);
    return c.edge.labelAt = u.orient === "h" ? { x: u.x, y: u.y - 11 } : { x: u.x + 8, y: u.y }, c.edge.labelOrient = u.orient, c.edge;
  });
}
const Pi = { addedIndex: 0, removedIndex: Number.POSITIVE_INFINITY };
function Zn(e) {
  return new Map(((e == null ? void 0 : e.phases) ?? []).map((t, n) => [t.id, n]));
}
function wt(e, t) {
  if (!e) return Pi;
  const n = e.added !== void 0 ? t.get(e.added) ?? 0 : 0, r = e.removed !== void 0 ? t.get(e.removed) ?? Number.POSITIVE_INFINITY : Number.POSITIVE_INFINITY;
  return { addedIndex: n, removedIndex: r };
}
function Hn(e, t) {
  return {
    addedIndex: Math.max(e.addedIndex, t.addedIndex),
    removedIndex: Math.min(e.removedIndex, t.removedIndex)
  };
}
function gn(e, t) {
  return t >= e.addedIndex && t < e.removedIndex;
}
function Ti(e, t, n, r) {
  const o = Hn(
    wt(t, r),
    wt(n, r)
  );
  return e ? Hn(wt(e, r), o) : o;
}
function Ln(e, t, n) {
  const r = e == null ? void 0 : e.states;
  if (!r) return;
  let o = -1, a;
  for (const [s, d] of Object.entries(r)) {
    const l = n.get(s);
    l === void 0 || l > t || l < o || (o = l, a = d);
  }
  return a === "active" ? void 0 : a;
}
function nr(e) {
  var t;
  return ((t = e.timeline) == null ? void 0 : t.phases) ?? [];
}
function mo(e, t) {
  var o;
  const n = nr(e);
  if (n.length === 0) return;
  if (t && n.some((a) => a.id === t)) return t;
  const r = (o = e.timeline) == null ? void 0 : o.default;
  return r && n.some((a) => a.id === r) ? r : n[0].id;
}
function or(e, t) {
  const n = Zn(e.timeline), r = n.get(t);
  if (r === void 0) return;
  const o = {
    phaseId: t,
    phaseIndex: r,
    absentNodes: /* @__PURE__ */ new Set(),
    absentEdges: /* @__PURE__ */ new Set(),
    absentZones: /* @__PURE__ */ new Set(),
    nodeStates: /* @__PURE__ */ new Map(),
    edgeStates: /* @__PURE__ */ new Map(),
    zoneStates: /* @__PURE__ */ new Map()
  }, a = new Map(e.nodes.map((s) => [s.id, s.lifecycle]));
  for (const s of e.nodes) {
    if (!gn(wt(s.lifecycle, n), r)) {
      o.absentNodes.add(s.id);
      continue;
    }
    const d = Ln(s.lifecycle, r, n);
    d && o.nodeStates.set(s.id, d);
  }
  for (const s of e.edges) {
    const d = Ti(
      s.lifecycle,
      a.get(s.from),
      a.get(s.to),
      n
    );
    if (!gn(d, r)) {
      o.absentEdges.add(s.id);
      continue;
    }
    const l = Ln(s.lifecycle, r, n);
    l && o.edgeStates.set(s.id, l);
  }
  for (const s of e.zones) {
    if (!gn(wt(s.lifecycle, n), r)) {
      o.absentZones.add(s.id);
      continue;
    }
    const d = Ln(s.lifecycle, r, n);
    d && o.zoneStates.set(s.id, d);
  }
  return o;
}
const Bi = {
  planned: "archmap-lifecycle-planned",
  deprecated: "archmap-lifecycle-deprecated",
  removing: "archmap-lifecycle-removing"
};
function $n(e) {
  return Bi[e] ?? "";
}
function Oi(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const o of e.absentNodes) t.set(o, "archmap-phase-absent");
  for (const o of e.absentEdges) n.set(o, "archmap-phase-absent");
  for (const o of e.absentZones) r.set(o, "archmap-phase-absent");
  for (const [o, a] of e.nodeStates) {
    const s = $n(a);
    s && t.set(o, s);
  }
  for (const [o, a] of e.edgeStates) {
    const s = $n(a);
    s && n.set(o, s);
  }
  for (const [o, a] of e.zoneStates) {
    const s = $n(a);
    s && r.set(o, s);
  }
  return { nodeExtraClasses: t, edgeExtraClasses: n, boxExtraClasses: r };
}
const rr = {
  invalid_node_id: "error",
  duplicate_node: "error",
  invalid_yaml: "error",
  metadata_not_object: "error",
  edge_missing_endpoint: "error",
  edge_unknown_source: "error",
  edge_unknown_target: "error",
  scenario_unknown_start: "error",
  scenario_unknown_step: "error",
  image_url_disallowed: "error",
  zone_parent_conflict: "error",
  zone_cycle: "error",
  src_fetch_failed: "error",
  timeline_unknown_order_ref: "error",
  lifecycle_unknown_phase: "error",
  lifecycle_removed_before_added: "error",
  unknown_base_view: "warning",
  unknown_overlay: "warning",
  view_3d_unavailable: "warning",
  hotspot_out_of_bounds: "warning",
  external_transition_without_boundary: "warning",
  timeline_empty: "warning",
  timeline_order_duplicate: "warning",
  timeline_order_incomplete: "warning",
  timeline_unknown_default: "warning",
  lifecycle_without_timeline: "warning",
  lifecycle_edge_endpoint_absent: "warning",
  lifecycle_zone_member_present: "warning",
  unknown_lifecycle_state: "warning",
  missing_direction: "info",
  inferred_protocol: "info",
  inferred_auth_token: "info",
  inferred_flow: "info",
  inferred_zone: "info",
  node_without_metadata: "suggestion",
  node_zone_unknown: "suggestion",
  auth_token_without_recipient: "suggestion",
  data_without_classification: "suggestion",
  dataflow_missing_storage: "suggestion",
  telemetry_without_data_classification: "suggestion",
  placement_ref_unknown: "suggestion",
  scenario_incomplete: "suggestion",
  screen_node_without_image: "suggestion",
  transition_without_trigger: "suggestion",
  unreachable_screen: "suggestion",
  ambiguous_transition: "suggestion",
  lifecycle_state_while_absent: "suggestion"
};
function Ni(e) {
  return e.level ?? rr[e.code] ?? e.severity;
}
function ir(e) {
  return e === "error" ? "error" : e === "warning" ? "warning" : "info";
}
function Di(e) {
  const t = Ni(e);
  return e.level = t, e.severity = ir(t), !e.target && e.ref && (e.target = { type: e.ref.kind, id: e.ref.id }), e;
}
function fe(e, t, n, r) {
  const o = r ?? rr[e] ?? "warning";
  return {
    level: o,
    severity: ir(o),
    code: e,
    message: t,
    ref: n && n.type !== "view" ? { kind: n.type, id: n.id } : void 0,
    target: n
  };
}
const Ri = {
  error: "error",
  warning: "warn",
  suggestion: "info",
  info: "info"
}, Fi = /* @__PURE__ */ new Set([
  "screen_node_without_image",
  "transition_without_trigger",
  "unreachable_screen",
  "ambiguous_transition",
  "hotspot_out_of_bounds",
  "scenario_unknown_start",
  "scenario_unknown_step"
]);
function ar(e, t) {
  return Fi.has(e.code) ? (t == null ? void 0 : t.baseView) === "prototype" || (t == null ? void 0 : t.view) === "prototype" : !0;
}
function Hi(e, t) {
  return e.filter((n) => ar(n, t));
}
function yo(e, t = !0) {
  var o;
  const n = typeof t == "boolean" ? { enabled: t } : t;
  if (n.enabled === !1) return;
  const r = new Set(n.levels ?? ["error", "warning"]);
  for (const a of e.diagnostics) {
    const s = a.level ?? a.severity;
    if (!r.has(s)) continue;
    const d = `[ArchMap ${s}] ${a.code}: ${a.message}`;
    if (typeof n.logger == "function") {
      n.logger(a, d);
      continue;
    }
    const l = (o = n.logger) == null ? void 0 : o[s];
    if (l) {
      l(d);
      continue;
    }
    if (typeof console > "u") continue;
    const p = Ri[s] ?? "log";
    (console[p] ?? console.log)(d);
  }
}
function zt(e) {
  const t = [
    ...e.errors,
    ...e.warnings,
    ...e.suggestions,
    ...e.infos
  ].map(Di);
  e.diagnostics = t, e.errors = t.filter((n) => n.level === "error"), e.warnings = t.filter((n) => n.level === "warning"), e.suggestions = t.filter((n) => n.level === "suggestion"), e.infos = t.filter((n) => n.level === "info");
}
const Wi = /^[A-Za-z][A-Za-z0-9_-]*$/;
function ji(e) {
  const t = e.indexOf("%%");
  return (t === -1 ? e : e.slice(0, t)).trim();
}
function zn(e) {
  const t = e.trim(), n = /^([A-Za-z][A-Za-z0-9_-]*)/.exec(t);
  if (!n) return null;
  const r = n[1], o = t.slice(r.length).trim();
  if (o === "") return { id: r };
  let a;
  return (a = /^\[\((.*)\)\]$/.exec(o)) ? { id: r, label: a[1], shape: "database" } : (a = /^\(\((.*)\)\)$/.exec(o)) ? { id: r, label: a[1], shape: "circle" } : (a = /^\[(.*)\]$/.exec(o)) ? { id: r, label: a[1], shape: "rectangle" } : (a = /^\{(.*)\}$/.exec(o)) ? { id: r, label: a[1], shape: "diamond" } : null;
}
function Gi(e) {
  var h, g;
  const t = [], n = [], r = /* @__PURE__ */ new Map(), o = [], a = [], s = [];
  let d = "LR", l = !1;
  const p = (v) => {
    const { id: E, label: O, shape: H } = v;
    if (!Wi.test(E))
      return t.push(fe("invalid_node_id", `Invalid node id "${E}".`, { type: "node", id: E })), !1;
    const C = H !== void 0, _ = r.get(E);
    _ ? C && (_.defined ? t.push(fe("duplicate_node", `Duplicate definition of node "${E}".`, { type: "node", id: E })) : (_.label = O ?? E, _.shape = H, _.defined = !0)) : r.set(E, { id: E, label: O ?? E, shape: H ?? "rectangle", defined: C });
    const R = s[s.length - 1];
    return R && !R.members.includes(E) && R.members.push(E), !0;
  }, m = e.split(/\r?\n/);
  for (const v of m) {
    const E = ji(v);
    if (E === "") continue;
    const O = /^(?:graph|flowchart)\s+(LR|TD|TB)\s*$/i.exec(E);
    if (O) {
      d = O[1].toUpperCase() === "LR" ? "LR" : "TD", l = !0;
      continue;
    }
    const H = /^subgraph\s+(.+)$/i.exec(E);
    if (H) {
      const R = H[1].trim(), oe = /^([A-Za-z][A-Za-z0-9_-]*)(?:\s*\[(.*)\])?$/.exec(R), P = (h = s[s.length - 1]) == null ? void 0 : h.id, T = oe ? { id: oe[1], label: oe[2], members: [], ...P ? { parent: P } : {} } : { id: R, label: R, members: [], ...P ? { parent: P } : {} };
      a.push(T), s.push(T);
      continue;
    }
    if (/^end$/i.test(E)) {
      s.pop();
      continue;
    }
    const C = /^(.+?)\s*-->\s*(?:\|([^|]*)\|\s*)?(.+?)\s*$/.exec(E);
    if (C) {
      const R = zn(C[1]), oe = zn(C[3]), P = (g = C[2]) == null ? void 0 : g.trim();
      if (!R || !oe) {
        n.push(fe("unparsed_line", `Could not parse edge line: "${E}".`));
        continue;
      }
      const T = p(R), le = p(oe);
      T && le && o.push({ from: R.id, to: oe.id, label: P || void 0 });
      continue;
    }
    const _ = zn(E);
    if (_) {
      p(_);
      continue;
    }
    n.push(fe("unparsed_line", `Ignored unrecognized line: "${E}".`));
  }
  return l || n.push(fe("missing_direction", "No `graph LR|TD` directive found; defaulting to LR.")), { direction: d, nodes: r, edges: o, subgraphs: a, errors: t, warnings: n };
}
/*! js-yaml 4.2.0 https://github.com/nodeca/js-yaml @license MIT */
var Vi = Object.create, sr = Object.defineProperty, qi = Object.getOwnPropertyDescriptor, Ui = Object.getOwnPropertyNames, Yi = Object.getPrototypeOf, Ki = Object.prototype.hasOwnProperty, ot = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), Zi = (e, t, n, r) => {
  if (t && typeof t == "object" || typeof t == "function") for (var o = Ui(t), a = 0, s = o.length, d; a < s; a++)
    d = o[a], !Ki.call(e, d) && d !== n && sr(e, d, {
      get: ((l) => t[l]).bind(null, d),
      enumerable: !(r = qi(t, d)) || r.enumerable
    });
  return e;
}, Xi = (e, t, n) => (n = e != null ? Vi(Yi(e)) : {}, Zi(sr(n, "default", {
  value: e,
  enumerable: !0
}), e)), Zt = /* @__PURE__ */ ot((e, t) => {
  function n(l) {
    return typeof l > "u" || l === null;
  }
  function r(l) {
    return typeof l == "object" && l !== null;
  }
  function o(l) {
    return Array.isArray(l) ? l : n(l) ? [] : [l];
  }
  function a(l, p) {
    if (p) {
      const m = Object.keys(p);
      for (let h = 0, g = m.length; h < g; h += 1) {
        const v = m[h];
        l[v] = p[v];
      }
    }
    return l;
  }
  function s(l, p) {
    let m = "";
    for (let h = 0; h < p; h += 1) m += l;
    return m;
  }
  function d(l) {
    return l === 0 && Number.NEGATIVE_INFINITY === 1 / l;
  }
  t.exports.isNothing = n, t.exports.isObject = r, t.exports.toArray = o, t.exports.repeat = s, t.exports.isNegativeZero = d, t.exports.extend = a;
}), Xt = /* @__PURE__ */ ot((e, t) => {
  function n(o, a) {
    let s = "";
    const d = o.reason || "(unknown reason)";
    return o.mark ? (o.mark.name && (s += 'in "' + o.mark.name + '" '), s += "(" + (o.mark.line + 1) + ":" + (o.mark.column + 1) + ")", !a && o.mark.snippet && (s += `

` + o.mark.snippet), d + " " + s) : d;
  }
  function r(o, a) {
    Error.call(this), this.name = "YAMLException", this.reason = o, this.mark = a, this.message = n(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = (/* @__PURE__ */ new Error()).stack || "";
  }
  r.prototype = Object.create(Error.prototype), r.prototype.constructor = r, r.prototype.toString = function(a) {
    return this.name + ": " + n(this, a);
  }, t.exports = r;
}), Qi = /* @__PURE__ */ ot((e, t) => {
  var n = Zt();
  function r(s, d, l, p, m) {
    let h = "", g = "";
    const v = Math.floor(m / 2) - 1;
    return p - d > v && (h = " ... ", d = p - v + h.length), l - p > v && (g = " ...", l = p + v - g.length), {
      str: h + s.slice(d, l).replace(/\t/g, "→") + g,
      pos: p - d + h.length
    };
  }
  function o(s, d) {
    return n.repeat(" ", d - s.length) + s;
  }
  function a(s, d) {
    if (d = Object.create(d || null), !s.buffer) return null;
    d.maxLength || (d.maxLength = 79), typeof d.indent != "number" && (d.indent = 1), typeof d.linesBefore != "number" && (d.linesBefore = 3), typeof d.linesAfter != "number" && (d.linesAfter = 2);
    const l = /\r?\n|\r|\0/g, p = [0], m = [];
    let h, g = -1;
    for (; h = l.exec(s.buffer); )
      m.push(h.index), p.push(h.index + h[0].length), s.position <= h.index && g < 0 && (g = p.length - 2);
    g < 0 && (g = p.length - 1);
    let v = "";
    const E = Math.min(s.line + d.linesAfter, m.length).toString().length, O = d.maxLength - (d.indent + E + 3);
    for (let C = 1; C <= d.linesBefore && !(g - C < 0); C++) {
      const _ = r(s.buffer, p[g - C], m[g - C], s.position - (p[g] - p[g - C]), O);
      v = n.repeat(" ", d.indent) + o((s.line - C + 1).toString(), E) + " | " + _.str + `
` + v;
    }
    const H = r(s.buffer, p[g], m[g], s.position, O);
    v += n.repeat(" ", d.indent) + o((s.line + 1).toString(), E) + " | " + H.str + `
`, v += n.repeat("-", d.indent + E + 3 + H.pos) + `^
`;
    for (let C = 1; C <= d.linesAfter && !(g + C >= m.length); C++) {
      const _ = r(s.buffer, p[g + C], m[g + C], s.position - (p[g] - p[g + C]), O);
      v += n.repeat(" ", d.indent) + o((s.line + C + 1).toString(), E) + " | " + _.str + `
`;
    }
    return v.replace(/\n$/, "");
  }
  t.exports = a;
}), mt = /* @__PURE__ */ ot((e, t) => {
  var n = Xt(), r = [
    "kind",
    "multi",
    "resolve",
    "construct",
    "instanceOf",
    "predicate",
    "represent",
    "representName",
    "defaultStyle",
    "styleAliases"
  ], o = [
    "scalar",
    "sequence",
    "mapping"
  ];
  function a(d) {
    const l = {};
    return d !== null && Object.keys(d).forEach(function(p) {
      d[p].forEach(function(m) {
        l[String(m)] = p;
      });
    }), l;
  }
  function s(d, l) {
    if (l = l || {}, Object.keys(l).forEach(function(p) {
      if (r.indexOf(p) === -1) throw new n('Unknown option "' + p + '" is met in definition of "' + d + '" YAML type.');
    }), this.options = l, this.tag = d, this.kind = l.kind || null, this.resolve = l.resolve || function() {
      return !0;
    }, this.construct = l.construct || function(p) {
      return p;
    }, this.instanceOf = l.instanceOf || null, this.predicate = l.predicate || null, this.represent = l.represent || null, this.representName = l.representName || null, this.defaultStyle = l.defaultStyle || null, this.multi = l.multi || !1, this.styleAliases = a(l.styleAliases || null), o.indexOf(this.kind) === -1) throw new n('Unknown kind "' + this.kind + '" is specified for "' + d + '" YAML type.');
  }
  t.exports = s;
}), cr = /* @__PURE__ */ ot((e, t) => {
  var n = Xt(), r = mt();
  function o(d, l) {
    const p = [];
    return d[l].forEach(function(m) {
      let h = p.length;
      p.forEach(function(g, v) {
        g.tag === m.tag && g.kind === m.kind && g.multi === m.multi && (h = v);
      }), p[h] = m;
    }), p;
  }
  function a() {
    const d = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    };
    function l(p) {
      p.multi ? (d.multi[p.kind].push(p), d.multi.fallback.push(p)) : d[p.kind][p.tag] = d.fallback[p.tag] = p;
    }
    for (let p = 0, m = arguments.length; p < m; p += 1) arguments[p].forEach(l);
    return d;
  }
  function s(d) {
    return this.extend(d);
  }
  s.prototype.extend = function(l) {
    let p = [], m = [];
    if (l instanceof r) m.push(l);
    else if (Array.isArray(l)) m = m.concat(l);
    else if (l && (Array.isArray(l.implicit) || Array.isArray(l.explicit)))
      l.implicit && (p = p.concat(l.implicit)), l.explicit && (m = m.concat(l.explicit));
    else throw new n("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    p.forEach(function(g) {
      if (!(g instanceof r)) throw new n("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (g.loadKind && g.loadKind !== "scalar") throw new n("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (g.multi) throw new n("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), m.forEach(function(g) {
      if (!(g instanceof r)) throw new n("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    const h = Object.create(s.prototype);
    return h.implicit = (this.implicit || []).concat(p), h.explicit = (this.explicit || []).concat(m), h.compiledImplicit = o(h, "implicit"), h.compiledExplicit = o(h, "explicit"), h.compiledTypeMap = a(h.compiledImplicit, h.compiledExplicit), h;
  }, t.exports = s;
}), lr = /* @__PURE__ */ ot((e, t) => {
  t.exports = new (mt())("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function(n) {
      return n !== null ? n : "";
    }
  });
}), dr = /* @__PURE__ */ ot((e, t) => {
  t.exports = new (mt())("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function(n) {
      return n !== null ? n : [];
    }
  });
}), pr = /* @__PURE__ */ ot((e, t) => {
  t.exports = new (mt())("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function(n) {
      return n !== null ? n : {};
    }
  });
}), ur = /* @__PURE__ */ ot((e, t) => {
  t.exports = new (cr())({ explicit: [
    lr(),
    dr(),
    pr()
  ] });
}), fr = /* @__PURE__ */ ot((e, t) => {
  var n = mt();
  function r(s) {
    if (s === null) return !0;
    const d = s.length;
    return d === 1 && s === "~" || d === 4 && (s === "null" || s === "Null" || s === "NULL");
  }
  function o() {
    return null;
  }
  function a(s) {
    return s === null;
  }
  t.exports = new n("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: r,
    construct: o,
    predicate: a,
    represent: {
      canonical: function() {
        return "~";
      },
      lowercase: function() {
        return "null";
      },
      uppercase: function() {
        return "NULL";
      },
      camelcase: function() {
        return "Null";
      },
      empty: function() {
        return "";
      }
    },
    defaultStyle: "lowercase"
  });
}), hr = /* @__PURE__ */ ot((e, t) => {
  var n = mt();
  function r(s) {
    if (s === null) return !1;
    const d = s.length;
    return d === 4 && (s === "true" || s === "True" || s === "TRUE") || d === 5 && (s === "false" || s === "False" || s === "FALSE");
  }
  function o(s) {
    return s === "true" || s === "True" || s === "TRUE";
  }
  function a(s) {
    return Object.prototype.toString.call(s) === "[object Boolean]";
  }
  t.exports = new n("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: r,
    construct: o,
    predicate: a,
    represent: {
      lowercase: function(s) {
        return s ? "true" : "false";
      },
      uppercase: function(s) {
        return s ? "TRUE" : "FALSE";
      },
      camelcase: function(s) {
        return s ? "True" : "False";
      }
    },
    defaultStyle: "lowercase"
  });
}), gr = /* @__PURE__ */ ot((e, t) => {
  var n = Zt(), r = mt();
  function o(h) {
    return h >= 48 && h <= 57 || h >= 65 && h <= 70 || h >= 97 && h <= 102;
  }
  function a(h) {
    return h >= 48 && h <= 55;
  }
  function s(h) {
    return h >= 48 && h <= 57;
  }
  function d(h) {
    if (h === null) return !1;
    const g = h.length;
    let v = 0, E = !1;
    if (!g) return !1;
    let O = h[v];
    if ((O === "-" || O === "+") && (O = h[++v]), O === "0") {
      if (v + 1 === g) return !0;
      if (O = h[++v], O === "b") {
        for (v++; v < g; v++) {
          if (O = h[v], O !== "0" && O !== "1") return !1;
          E = !0;
        }
        return E && Number.isFinite(l(h));
      }
      if (O === "x") {
        for (v++; v < g; v++) {
          if (!o(h.charCodeAt(v))) return !1;
          E = !0;
        }
        return E && Number.isFinite(l(h));
      }
      if (O === "o") {
        for (v++; v < g; v++) {
          if (!a(h.charCodeAt(v))) return !1;
          E = !0;
        }
        return E && Number.isFinite(l(h));
      }
    }
    for (; v < g; v++) {
      if (!s(h.charCodeAt(v))) return !1;
      E = !0;
    }
    return E ? Number.isFinite(l(h)) : !1;
  }
  function l(h) {
    let g = h, v = 1, E = g[0];
    if ((E === "-" || E === "+") && (E === "-" && (v = -1), g = g.slice(1), E = g[0]), g === "0") return 0;
    if (E === "0") {
      if (g[1] === "b") return v * parseInt(g.slice(2), 2);
      if (g[1] === "x") return v * parseInt(g.slice(2), 16);
      if (g[1] === "o") return v * parseInt(g.slice(2), 8);
    }
    return v * parseInt(g, 10);
  }
  function p(h) {
    return l(h);
  }
  function m(h) {
    return Object.prototype.toString.call(h) === "[object Number]" && h % 1 === 0 && !n.isNegativeZero(h);
  }
  t.exports = new r("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: d,
    construct: p,
    predicate: m,
    represent: {
      binary: function(h) {
        return h >= 0 ? "0b" + h.toString(2) : "-0b" + h.toString(2).slice(1);
      },
      octal: function(h) {
        return h >= 0 ? "0o" + h.toString(8) : "-0o" + h.toString(8).slice(1);
      },
      decimal: function(h) {
        return h.toString(10);
      },
      hexadecimal: function(h) {
        return h >= 0 ? "0x" + h.toString(16).toUpperCase() : "-0x" + h.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  });
}), mr = /* @__PURE__ */ ot((e, t) => {
  var n = Zt(), r = mt(), o = /* @__PURE__ */ new RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), a = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
  function s(h) {
    return h === null || !o.test(h) ? !1 : Number.isFinite(parseFloat(h, 10)) ? !0 : a.test(h);
  }
  function d(h) {
    let g = h.toLowerCase();
    const v = g[0] === "-" ? -1 : 1;
    return "+-".indexOf(g[0]) >= 0 && (g = g.slice(1)), g === ".inf" ? v === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : g === ".nan" ? NaN : v * parseFloat(g, 10);
  }
  var l = /^[-+]?[0-9]+e/;
  function p(h, g) {
    if (isNaN(h)) switch (g) {
      case "lowercase":
        return ".nan";
      case "uppercase":
        return ".NAN";
      case "camelcase":
        return ".NaN";
    }
    else if (Number.POSITIVE_INFINITY === h) switch (g) {
      case "lowercase":
        return ".inf";
      case "uppercase":
        return ".INF";
      case "camelcase":
        return ".Inf";
    }
    else if (Number.NEGATIVE_INFINITY === h) switch (g) {
      case "lowercase":
        return "-.inf";
      case "uppercase":
        return "-.INF";
      case "camelcase":
        return "-.Inf";
    }
    else if (n.isNegativeZero(h)) return "-0.0";
    const v = h.toString(10);
    return l.test(v) ? v.replace("e", ".e") : v;
  }
  function m(h) {
    return Object.prototype.toString.call(h) === "[object Number]" && (h % 1 !== 0 || n.isNegativeZero(h));
  }
  t.exports = new r("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: s,
    construct: d,
    predicate: m,
    represent: p,
    defaultStyle: "lowercase"
  });
}), yr = /* @__PURE__ */ ot((e, t) => {
  t.exports = ur().extend({ implicit: [
    fr(),
    hr(),
    gr(),
    mr()
  ] });
}), br = /* @__PURE__ */ ot((e, t) => {
  t.exports = yr();
}), xr = /* @__PURE__ */ ot((e, t) => {
  var n = mt(), r = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), o = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
  function a(l) {
    return l === null ? !1 : r.exec(l) !== null || o.exec(l) !== null;
  }
  function s(l) {
    let p = 0, m = null, h = r.exec(l);
    if (h === null && (h = o.exec(l)), h === null) throw new Error("Date resolve error");
    const g = +h[1], v = +h[2] - 1, E = +h[3];
    if (!h[4]) return new Date(Date.UTC(g, v, E));
    const O = +h[4], H = +h[5], C = +h[6];
    if (h[7]) {
      for (p = h[7].slice(0, 3); p.length < 3; ) p += "0";
      p = +p;
    }
    if (h[9]) {
      const R = +h[10], oe = +(h[11] || 0);
      m = (R * 60 + oe) * 6e4, h[9] === "-" && (m = -m);
    }
    const _ = new Date(Date.UTC(g, v, E, O, H, C, p));
    return m && _.setTime(_.getTime() - m), _;
  }
  function d(l) {
    return l.toISOString();
  }
  t.exports = new n("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: a,
    construct: s,
    instanceOf: Date,
    represent: d
  });
}), vr = /* @__PURE__ */ ot((e, t) => {
  var n = mt();
  function r(o) {
    return o === "<<" || o === null;
  }
  t.exports = new n("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: r
  });
}), wr = /* @__PURE__ */ ot((e, t) => {
  var n = mt(), r = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function o(l) {
    if (l === null) return !1;
    let p = 0;
    const m = l.length, h = r;
    for (let g = 0; g < m; g++) {
      const v = h.indexOf(l.charAt(g));
      if (!(v > 64)) {
        if (v < 0) return !1;
        p += 6;
      }
    }
    return p % 8 === 0;
  }
  function a(l) {
    const p = l.replace(/[\r\n=]/g, ""), m = p.length, h = r;
    let g = 0;
    const v = [];
    for (let O = 0; O < m; O++)
      O % 4 === 0 && O && (v.push(g >> 16 & 255), v.push(g >> 8 & 255), v.push(g & 255)), g = g << 6 | h.indexOf(p.charAt(O));
    const E = m % 4 * 6;
    return E === 0 ? (v.push(g >> 16 & 255), v.push(g >> 8 & 255), v.push(g & 255)) : E === 18 ? (v.push(g >> 10 & 255), v.push(g >> 2 & 255)) : E === 12 && v.push(g >> 4 & 255), new Uint8Array(v);
  }
  function s(l) {
    let p = "", m = 0;
    const h = l.length, g = r;
    for (let E = 0; E < h; E++)
      E % 3 === 0 && E && (p += g[m >> 18 & 63], p += g[m >> 12 & 63], p += g[m >> 6 & 63], p += g[m & 63]), m = (m << 8) + l[E];
    const v = h % 3;
    return v === 0 ? (p += g[m >> 18 & 63], p += g[m >> 12 & 63], p += g[m >> 6 & 63], p += g[m & 63]) : v === 2 ? (p += g[m >> 10 & 63], p += g[m >> 4 & 63], p += g[m << 2 & 63], p += g[64]) : v === 1 && (p += g[m >> 2 & 63], p += g[m << 4 & 63], p += g[64], p += g[64]), p;
  }
  function d(l) {
    return Object.prototype.toString.call(l) === "[object Uint8Array]";
  }
  t.exports = new n("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: o,
    construct: a,
    predicate: d,
    represent: s
  });
}), _r = /* @__PURE__ */ ot((e, t) => {
  var n = mt(), r = Object.prototype.hasOwnProperty, o = Object.prototype.toString;
  function a(d) {
    if (d === null) return !0;
    const l = [], p = d;
    for (let m = 0, h = p.length; m < h; m += 1) {
      const g = p[m];
      let v = !1;
      if (o.call(g) !== "[object Object]") return !1;
      let E;
      for (E in g) if (r.call(g, E)) if (!v) v = !0;
      else return !1;
      if (!v) return !1;
      if (l.indexOf(E) === -1) l.push(E);
      else return !1;
    }
    return !0;
  }
  function s(d) {
    return d !== null ? d : [];
  }
  t.exports = new n("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: a,
    construct: s
  });
}), kr = /* @__PURE__ */ ot((e, t) => {
  var n = mt(), r = Object.prototype.toString;
  function o(s) {
    if (s === null) return !0;
    const d = s, l = new Array(d.length);
    for (let p = 0, m = d.length; p < m; p += 1) {
      const h = d[p];
      if (r.call(h) !== "[object Object]") return !1;
      const g = Object.keys(h);
      if (g.length !== 1) return !1;
      l[p] = [g[0], h[g[0]]];
    }
    return !0;
  }
  function a(s) {
    if (s === null) return [];
    const d = s, l = new Array(d.length);
    for (let p = 0, m = d.length; p < m; p += 1) {
      const h = d[p], g = Object.keys(h);
      l[p] = [g[0], h[g[0]]];
    }
    return l;
  }
  t.exports = new n("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: o,
    construct: a
  });
}), Mr = /* @__PURE__ */ ot((e, t) => {
  var n = mt(), r = Object.prototype.hasOwnProperty;
  function o(s) {
    if (s === null) return !0;
    const d = s;
    for (const l in d) if (r.call(d, l) && d[l] !== null)
      return !1;
    return !0;
  }
  function a(s) {
    return s !== null ? s : {};
  }
  t.exports = new n("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: o,
    construct: a
  });
}), Xn = /* @__PURE__ */ ot((e, t) => {
  t.exports = br().extend({
    implicit: [xr(), vr()],
    explicit: [
      wr(),
      _r(),
      kr(),
      Mr()
    ]
  });
}), Ji = /* @__PURE__ */ ot((e, t) => {
  var n = Zt(), r = Xt(), o = Qi(), a = Xn(), s = Object.prototype.hasOwnProperty, d = 1, l = 2, p = 3, m = 4, h = 1, g = 2, v = 3, E = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, O = /[\x85\u2028\u2029]/, H = /[,\[\]{}]/, C = /^(?:!|!!|![0-9A-Za-z-]+!)$/, _ = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function R(i) {
    return Object.prototype.toString.call(i);
  }
  function oe(i) {
    return i === 10 || i === 13;
  }
  function P(i) {
    return i === 9 || i === 32;
  }
  function T(i) {
    return i === 9 || i === 32 || i === 10 || i === 13;
  }
  function le(i) {
    return i === 44 || i === 91 || i === 93 || i === 123 || i === 125;
  }
  function Se(i) {
    if (i >= 48 && i <= 57) return i - 48;
    const F = i | 32;
    return F >= 97 && F <= 102 ? F - 97 + 10 : -1;
  }
  function $e(i) {
    return i === 120 ? 2 : i === 117 ? 4 : i === 85 ? 8 : 0;
  }
  function S(i) {
    return i >= 48 && i <= 57 ? i - 48 : -1;
  }
  function he(i) {
    switch (i) {
      case 48:
        return "\0";
      case 97:
        return "\x07";
      case 98:
        return "\b";
      case 116:
        return "	";
      case 9:
        return "	";
      case 110:
        return `
`;
      case 118:
        return "\v";
      case 102:
        return "\f";
      case 114:
        return "\r";
      case 101:
        return "\x1B";
      case 32:
        return " ";
      case 34:
        return '"';
      case 47:
        return "/";
      case 92:
        return "\\";
      case 78:
        return "";
      case 95:
        return " ";
      case 76:
        return "\u2028";
      case 80:
        return "\u2029";
      default:
        return "";
    }
  }
  function Be(i) {
    return i <= 65535 ? String.fromCharCode(i) : String.fromCharCode((i - 65536 >> 10) + 55296, (i - 65536 & 1023) + 56320);
  }
  function Ie(i, F, J) {
    F === "__proto__" ? Object.defineProperty(i, F, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: J
    }) : i[F] = J;
  }
  var B = new Array(256), D = new Array(256);
  for (let i = 0; i < 256; i++)
    B[i] = he(i) ? 1 : 0, D[i] = he(i);
  function W(i, F) {
    this.input = i, this.filename = F.filename || null, this.schema = F.schema || a, this.onWarning = F.onWarning || null, this.legacy = F.legacy || !1, this.json = F.json || !1, this.listener = F.listener || null, this.maxDepth = typeof F.maxDepth == "number" ? F.maxDepth : 100, this.maxMergeSeqLength = typeof F.maxMergeSeqLength == "number" ? F.maxMergeSeqLength : 20, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = i.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  function Z(i, F) {
    const J = {
      name: i.filename,
      buffer: i.input.slice(0, -1),
      position: i.position,
      line: i.line,
      column: i.position - i.lineStart
    };
    return J.snippet = o(J), new r(F, J);
  }
  function k(i, F) {
    throw Z(i, F);
  }
  function A(i, F) {
    i.onWarning && i.onWarning.call(null, Z(i, F));
  }
  function w(i, F, J) {
    const b = i.anchorMapTransactions;
    if (b.length !== 0) {
      const M = b[b.length - 1];
      s.call(M, F) || (M[F] = {
        existed: s.call(i.anchorMap, F),
        value: i.anchorMap[F]
      });
    }
    i.anchorMap[F] = J;
  }
  function V(i) {
    i.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
  }
  function X(i) {
    const F = i.anchorMapTransactions.pop(), J = i.anchorMapTransactions;
    if (J.length === 0) return;
    const b = J[J.length - 1], M = Object.keys(F);
    for (let q = 0, f = M.length; q < f; q += 1) {
      const I = M[q];
      s.call(b, I) || (b[I] = F[I]);
    }
  }
  function Ee(i) {
    const F = i.anchorMapTransactions.pop(), J = Object.keys(F);
    for (let b = J.length - 1; b >= 0; b -= 1) {
      const M = F[J[b]];
      M.existed ? i.anchorMap[J[b]] = M.value : delete i.anchorMap[J[b]];
    }
  }
  function _e(i) {
    return {
      position: i.position,
      line: i.line,
      lineStart: i.lineStart,
      lineIndent: i.lineIndent,
      firstTabInLine: i.firstTabInLine,
      tag: i.tag,
      anchor: i.anchor,
      kind: i.kind,
      result: i.result
    };
  }
  function Pe(i, F) {
    i.position = F.position, i.line = F.line, i.lineStart = F.lineStart, i.lineIndent = F.lineIndent, i.firstTabInLine = F.firstTabInLine, i.tag = F.tag, i.anchor = F.anchor, i.kind = F.kind, i.result = F.result;
  }
  var be = {
    YAML: function(F, J, b) {
      F.version !== null && k(F, "duplication of %YAML directive"), b.length !== 1 && k(F, "YAML directive accepts exactly one argument");
      const M = /^([0-9]+)\.([0-9]+)$/.exec(b[0]);
      M === null && k(F, "ill-formed argument of the YAML directive");
      const q = parseInt(M[1], 10), f = parseInt(M[2], 10);
      q !== 1 && k(F, "unacceptable YAML version of the document"), F.version = b[0], F.checkLineBreaks = f < 2, f !== 1 && f !== 2 && A(F, "unsupported YAML version of the document");
    },
    TAG: function(F, J, b) {
      let M;
      b.length !== 2 && k(F, "TAG directive accepts exactly two arguments");
      const q = b[0];
      M = b[1], C.test(q) || k(F, "ill-formed tag handle (first argument) of the TAG directive"), s.call(F.tagMap, q) && k(F, 'there is a previously declared suffix for "' + q + '" tag handle'), _.test(M) || k(F, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        M = decodeURIComponent(M);
      } catch {
        k(F, "tag prefix is malformed: " + M);
      }
      F.tagMap[q] = M;
    }
  };
  function Te(i, F, J, b) {
    if (F < J) {
      const M = i.input.slice(F, J);
      if (b) for (let q = 0, f = M.length; q < f; q += 1) {
        const I = M.charCodeAt(q);
        I === 9 || I >= 32 && I <= 1114111 || k(i, "expected valid JSON character");
      }
      else E.test(M) && k(i, "the stream contains non-printable characters");
      i.result += M;
    }
  }
  function Fe(i, F, J, b) {
    n.isObject(J) || k(i, "cannot merge mappings; the provided source object is unacceptable");
    const M = Object.keys(J);
    for (let q = 0, f = M.length; q < f; q += 1) {
      const I = M[q];
      s.call(F, I) || (Ie(F, I, J[I]), b[I] = !0);
    }
  }
  function De(i, F, J, b, M, q, f, I, U) {
    if (Array.isArray(M)) {
      M = Array.prototype.slice.call(M);
      for (let G = 0, K = M.length; G < K; G += 1)
        Array.isArray(M[G]) && k(i, "nested arrays are not supported inside keys"), typeof M == "object" && R(M[G]) === "[object Object]" && (M[G] = "[object Object]");
    }
    if (typeof M == "object" && R(M) === "[object Object]" && (M = "[object Object]"), M = String(M), F === null && (F = {}), b === "tag:yaml.org,2002:merge") if (Array.isArray(q)) {
      q.length > i.maxMergeSeqLength && k(i, "merge sequence length exceeded maxMergeSeqLength (" + i.maxMergeSeqLength + ")");
      const G = /* @__PURE__ */ new Set();
      for (let K = 0, re = q.length; K < re; K += 1) {
        const Y = q[K];
        G.has(Y) || (G.add(Y), Fe(i, F, Y, J));
      }
    } else Fe(i, F, q, J);
    else
      !i.json && !s.call(J, M) && s.call(F, M) && (i.line = f || i.line, i.lineStart = I || i.lineStart, i.position = U || i.position, k(i, "duplicated mapping key")), Ie(F, M, q), delete J[M];
    return F;
  }
  function ke(i) {
    const F = i.input.charCodeAt(i.position);
    F === 10 ? i.position++ : F === 13 ? (i.position++, i.input.charCodeAt(i.position) === 10 && i.position++) : k(i, "a line break is expected"), i.line += 1, i.lineStart = i.position, i.firstTabInLine = -1;
  }
  function Le(i, F, J) {
    let b = 0, M = i.input.charCodeAt(i.position);
    for (; M !== 0; ) {
      for (; P(M); )
        M === 9 && i.firstTabInLine === -1 && (i.firstTabInLine = i.position), M = i.input.charCodeAt(++i.position);
      if (F && M === 35) do
        M = i.input.charCodeAt(++i.position);
      while (M !== 10 && M !== 13 && M !== 0);
      if (oe(M))
        for (ke(i), M = i.input.charCodeAt(i.position), b++, i.lineIndent = 0; M === 32; )
          i.lineIndent++, M = i.input.charCodeAt(++i.position);
      else break;
    }
    return J !== -1 && b !== 0 && i.lineIndent < J && A(i, "deficient indentation"), b;
  }
  function Ve(i) {
    let F = i.position, J = i.input.charCodeAt(F);
    return !!((J === 45 || J === 46) && J === i.input.charCodeAt(F + 1) && J === i.input.charCodeAt(F + 2) && (F += 3, J = i.input.charCodeAt(F), J === 0 || T(J)));
  }
  function Ue(i, F) {
    F === 1 ? i.result += " " : F > 1 && (i.result += n.repeat(`
`, F - 1));
  }
  function rt(i, F, J) {
    let b, M, q, f, I, U;
    const G = i.kind, K = i.result;
    let re = i.input.charCodeAt(i.position);
    if (T(re) || le(re) || re === 35 || re === 38 || re === 42 || re === 33 || re === 124 || re === 62 || re === 39 || re === 34 || re === 37 || re === 64 || re === 96) return !1;
    if (re === 63 || re === 45) {
      const Y = i.input.charCodeAt(i.position + 1);
      if (T(Y) || J && le(Y)) return !1;
    }
    for (i.kind = "scalar", i.result = "", b = M = i.position, q = !1; re !== 0; ) {
      if (re === 58) {
        const Y = i.input.charCodeAt(i.position + 1);
        if (T(Y) || J && le(Y)) break;
      } else if (re === 35) {
        if (T(i.input.charCodeAt(i.position - 1))) break;
      } else {
        if (i.position === i.lineStart && Ve(i) || J && le(re)) break;
        if (oe(re))
          if (f = i.line, I = i.lineStart, U = i.lineIndent, Le(i, !1, -1), i.lineIndent >= F) {
            q = !0, re = i.input.charCodeAt(i.position);
            continue;
          } else {
            i.position = M, i.line = f, i.lineStart = I, i.lineIndent = U;
            break;
          }
      }
      q && (Te(i, b, M, !1), Ue(i, i.line - f), b = M = i.position, q = !1), P(re) || (M = i.position + 1), re = i.input.charCodeAt(++i.position);
    }
    return Te(i, b, M, !1), i.result ? !0 : (i.kind = G, i.result = K, !1);
  }
  function it(i, F) {
    let J, b, M = i.input.charCodeAt(i.position);
    if (M !== 39) return !1;
    for (i.kind = "scalar", i.result = "", i.position++, J = b = i.position; (M = i.input.charCodeAt(i.position)) !== 0; ) if (M === 39)
      if (Te(i, J, i.position, !0), M = i.input.charCodeAt(++i.position), M === 39)
        J = i.position, i.position++, b = i.position;
      else return !0;
    else oe(M) ? (Te(i, J, b, !0), Ue(i, Le(i, !1, F)), J = b = i.position) : i.position === i.lineStart && Ve(i) ? k(i, "unexpected end of the document within a single quoted scalar") : (i.position++, P(M) || (b = i.position));
    k(i, "unexpected end of the stream within a single quoted scalar");
  }
  function ue(i, F) {
    let J, b, M, q = i.input.charCodeAt(i.position);
    if (q !== 34) return !1;
    for (i.kind = "scalar", i.result = "", i.position++, J = b = i.position; (q = i.input.charCodeAt(i.position)) !== 0; ) {
      if (q === 34)
        return Te(i, J, i.position, !0), i.position++, !0;
      if (q === 92) {
        if (Te(i, J, i.position, !0), q = i.input.charCodeAt(++i.position), oe(q)) Le(i, !1, F);
        else if (q < 256 && B[q])
          i.result += D[q], i.position++;
        else if ((M = $e(q)) > 0) {
          let f = M, I = 0;
          for (; f > 0; f--)
            q = i.input.charCodeAt(++i.position), (M = Se(q)) >= 0 ? I = (I << 4) + M : k(i, "expected hexadecimal character");
          i.result += Be(I), i.position++;
        } else k(i, "unknown escape sequence");
        J = b = i.position;
      } else oe(q) ? (Te(i, J, b, !0), Ue(i, Le(i, !1, F)), J = b = i.position) : i.position === i.lineStart && Ve(i) ? k(i, "unexpected end of the document within a double quoted scalar") : (i.position++, P(q) || (b = i.position));
    }
    k(i, "unexpected end of the stream within a double quoted scalar");
  }
  function Oe(i, F) {
    let J = !0, b, M, q;
    const f = i.tag;
    let I;
    const U = i.anchor;
    let G, K, re, Y;
    const ne = /* @__PURE__ */ Object.create(null);
    let ee, xe, Ne, qe = i.input.charCodeAt(i.position);
    if (qe === 91)
      G = 93, Y = !1, I = [];
    else if (qe === 123)
      G = 125, Y = !0, I = {};
    else return !1;
    for (i.anchor !== null && w(i, i.anchor, I), qe = i.input.charCodeAt(++i.position); qe !== 0; ) {
      if (Le(i, !0, F), qe = i.input.charCodeAt(i.position), qe === G)
        return i.position++, i.tag = f, i.anchor = U, i.kind = Y ? "mapping" : "sequence", i.result = I, !0;
      J ? qe === 44 && k(i, "expected the node content, but found ','") : k(i, "missed comma between flow collection entries"), xe = ee = Ne = null, K = re = !1, qe === 63 && T(i.input.charCodeAt(i.position + 1)) && (K = re = !0, i.position++, Le(i, !0, F)), b = i.line, M = i.lineStart, q = i.position, Je(i, F, d, !1, !0), xe = i.tag, ee = i.result, Le(i, !0, F), qe = i.input.charCodeAt(i.position), (re || i.line === b) && qe === 58 && (K = !0, qe = i.input.charCodeAt(++i.position), Le(i, !0, F), Je(i, F, d, !1, !0), Ne = i.result), Y ? De(i, I, ne, xe, ee, Ne, b, M, q) : K ? I.push(De(i, null, ne, xe, ee, Ne, b, M, q)) : I.push(ee), Le(i, !0, F), qe = i.input.charCodeAt(i.position), qe === 44 ? (J = !0, qe = i.input.charCodeAt(++i.position)) : J = !1;
    }
    k(i, "unexpected end of the stream within a flow collection");
  }
  function je(i, F) {
    let J, b = h, M = !1, q = !1, f = F, I = 0, U = !1, G, K = i.input.charCodeAt(i.position);
    if (K === 124) J = !1;
    else if (K === 62) J = !0;
    else return !1;
    for (i.kind = "scalar", i.result = ""; K !== 0; )
      if (K = i.input.charCodeAt(++i.position), K === 43 || K === 45) h === b ? b = K === 43 ? v : g : k(i, "repeat of a chomping mode identifier");
      else if ((G = S(K)) >= 0) G === 0 ? k(i, "bad explicit indentation width of a block scalar; it cannot be less than one") : q ? k(i, "repeat of an indentation width identifier") : (f = F + G - 1, q = !0);
      else break;
    if (P(K)) {
      do
        K = i.input.charCodeAt(++i.position);
      while (P(K));
      if (K === 35) do
        K = i.input.charCodeAt(++i.position);
      while (!oe(K) && K !== 0);
    }
    for (; K !== 0; ) {
      for (ke(i), i.lineIndent = 0, K = i.input.charCodeAt(i.position); (!q || i.lineIndent < f) && K === 32; )
        i.lineIndent++, K = i.input.charCodeAt(++i.position);
      if (!q && i.lineIndent > f && (f = i.lineIndent), oe(K)) {
        I++;
        continue;
      }
      if (!q && f === 0 && k(i, "missing indentation for block scalar"), i.lineIndent < f) {
        b === v ? i.result += n.repeat(`
`, M ? 1 + I : I) : b === h && M && (i.result += `
`);
        break;
      }
      J ? P(K) ? (U = !0, i.result += n.repeat(`
`, M ? 1 + I : I)) : U ? (U = !1, i.result += n.repeat(`
`, I + 1)) : I === 0 ? M && (i.result += " ") : i.result += n.repeat(`
`, I) : i.result += n.repeat(`
`, M ? 1 + I : I), M = !0, q = !0, I = 0;
      const re = i.position;
      for (; !oe(K) && K !== 0; ) K = i.input.charCodeAt(++i.position);
      Te(i, re, i.position, !1);
    }
    return !0;
  }
  function Ge(i, F) {
    const J = i.tag, b = i.anchor, M = [];
    let q = !1;
    if (i.firstTabInLine !== -1) return !1;
    i.anchor !== null && w(i, i.anchor, M);
    let f = i.input.charCodeAt(i.position);
    for (; f !== 0 && (i.firstTabInLine !== -1 && (i.position = i.firstTabInLine, k(i, "tab characters must not be used in indentation")), !(f !== 45 || !T(i.input.charCodeAt(i.position + 1)))); ) {
      if (q = !0, i.position++, Le(i, !0, -1) && i.lineIndent <= F) {
        M.push(null), f = i.input.charCodeAt(i.position);
        continue;
      }
      const I = i.line;
      if (Je(i, F, p, !1, !0), M.push(i.result), Le(i, !0, -1), f = i.input.charCodeAt(i.position), (i.line === I || i.lineIndent > F) && f !== 0) k(i, "bad indentation of a sequence entry");
      else if (i.lineIndent < F) break;
    }
    return q ? (i.tag = J, i.anchor = b, i.kind = "sequence", i.result = M, !0) : !1;
  }
  function He(i, F, J) {
    let b, M, q, f;
    const I = i.tag, U = i.anchor, G = {}, K = /* @__PURE__ */ Object.create(null);
    let re = null, Y = null, ne = null, ee = !1, xe = !1;
    if (i.firstTabInLine !== -1) return !1;
    i.anchor !== null && w(i, i.anchor, G);
    let Ne = i.input.charCodeAt(i.position);
    for (; Ne !== 0; ) {
      !ee && i.firstTabInLine !== -1 && (i.position = i.firstTabInLine, k(i, "tab characters must not be used in indentation"));
      const qe = i.input.charCodeAt(i.position + 1), et = i.line;
      if ((Ne === 63 || Ne === 58) && T(qe))
        Ne === 63 ? (ee && (De(i, G, K, re, Y, null, M, q, f), re = Y = ne = null), xe = !0, ee = !0, b = !0) : ee ? (ee = !1, b = !0) : k(i, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), i.position += 1, Ne = qe;
      else {
        if (M = i.line, q = i.lineStart, f = i.position, !Je(i, J, l, !1, !0)) break;
        if (i.line === et) {
          for (Ne = i.input.charCodeAt(i.position); P(Ne); ) Ne = i.input.charCodeAt(++i.position);
          if (Ne === 58)
            Ne = i.input.charCodeAt(++i.position), T(Ne) || k(i, "a whitespace character is expected after the key-value separator within a block mapping"), ee && (De(i, G, K, re, Y, null, M, q, f), re = Y = ne = null), xe = !0, ee = !1, b = !1, re = i.tag, Y = i.result;
          else if (xe) k(i, "can not read an implicit mapping pair; a colon is missed");
          else
            return i.tag = I, i.anchor = U, !0;
        } else if (xe) k(i, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return i.tag = I, i.anchor = U, !0;
      }
      if ((i.line === et || i.lineIndent > F) && (ee && (M = i.line, q = i.lineStart, f = i.position), Je(i, F, m, !0, b) && (ee ? Y = i.result : ne = i.result), ee || (De(i, G, K, re, Y, ne, M, q, f), re = Y = ne = null), Le(i, !0, -1), Ne = i.input.charCodeAt(i.position)), (i.line === et || i.lineIndent > F) && Ne !== 0) k(i, "bad indentation of a mapping entry");
      else if (i.lineIndent < F) break;
    }
    return ee && De(i, G, K, re, Y, null, M, q, f), xe && (i.tag = I, i.anchor = U, i.kind = "mapping", i.result = G), xe;
  }
  function ct(i) {
    let F = !1, J = !1, b, M, q = i.input.charCodeAt(i.position);
    if (q !== 33) return !1;
    i.tag !== null && k(i, "duplication of a tag property"), q = i.input.charCodeAt(++i.position), q === 60 ? (F = !0, q = i.input.charCodeAt(++i.position)) : q === 33 ? (J = !0, b = "!!", q = i.input.charCodeAt(++i.position)) : b = "!";
    let f = i.position;
    if (F) {
      do
        q = i.input.charCodeAt(++i.position);
      while (q !== 0 && q !== 62);
      i.position < i.length ? (M = i.input.slice(f, i.position), q = i.input.charCodeAt(++i.position)) : k(i, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; q !== 0 && !T(q); )
        q === 33 && (J ? k(i, "tag suffix cannot contain exclamation marks") : (b = i.input.slice(f - 1, i.position + 1), C.test(b) || k(i, "named tag handle cannot contain such characters"), J = !0, f = i.position + 1)), q = i.input.charCodeAt(++i.position);
      M = i.input.slice(f, i.position), H.test(M) && k(i, "tag suffix cannot contain flow indicator characters");
    }
    M && !_.test(M) && k(i, "tag name cannot contain such characters: " + M);
    try {
      M = decodeURIComponent(M);
    } catch {
      k(i, "tag name is malformed: " + M);
    }
    return F ? i.tag = M : s.call(i.tagMap, b) ? i.tag = i.tagMap[b] + M : b === "!" ? i.tag = "!" + M : b === "!!" ? i.tag = "tag:yaml.org,2002:" + M : k(i, 'undeclared tag handle "' + b + '"'), !0;
  }
  function at(i) {
    let F = i.input.charCodeAt(i.position);
    if (F !== 38) return !1;
    i.anchor !== null && k(i, "duplication of an anchor property"), F = i.input.charCodeAt(++i.position);
    const J = i.position;
    for (; F !== 0 && !T(F) && !le(F); ) F = i.input.charCodeAt(++i.position);
    return i.position === J && k(i, "name of an anchor node must contain at least one character"), i.anchor = i.input.slice(J, i.position), !0;
  }
  function Me(i) {
    let F = i.input.charCodeAt(i.position);
    if (F !== 42) return !1;
    F = i.input.charCodeAt(++i.position);
    const J = i.position;
    for (; F !== 0 && !T(F) && !le(F); ) F = i.input.charCodeAt(++i.position);
    i.position === J && k(i, "name of an alias node must contain at least one character");
    const b = i.input.slice(J, i.position);
    return s.call(i.anchorMap, b) || k(i, 'unidentified alias "' + b + '"'), i.result = i.anchorMap[b], Le(i, !0, -1), !0;
  }
  function Re(i, F, J, b) {
    const M = _e(i);
    return V(i), Pe(i, F), i.tag = null, i.anchor = null, i.kind = null, i.result = null, He(i, J, b) && i.kind === "mapping" ? (X(i), !0) : (Ee(i), Pe(i, M), !1);
  }
  function Je(i, F, J, b, M) {
    let q, f, I = 1, U = !1, G = !1, K = null, re, Y, ne;
    i.depth >= i.maxDepth && k(i, "nesting exceeded maxDepth (" + i.maxDepth + ")"), i.depth += 1, i.listener !== null && i.listener("open", i), i.tag = null, i.anchor = null, i.kind = null, i.result = null;
    const ee = q = f = m === J || p === J;
    if (b && Le(i, !0, -1) && (U = !0, i.lineIndent > F ? I = 1 : i.lineIndent === F ? I = 0 : i.lineIndent < F && (I = -1)), I === 1) for (; ; ) {
      const xe = i.input.charCodeAt(i.position), Ne = _e(i);
      if (U && (xe === 33 && i.tag !== null || xe === 38 && i.anchor !== null) || !ct(i) && !at(i)) break;
      K === null && (K = Ne), Le(i, !0, -1) ? (U = !0, f = ee, i.lineIndent > F ? I = 1 : i.lineIndent === F ? I = 0 : i.lineIndent < F && (I = -1)) : f = !1;
    }
    if (f && (f = U || M), I === 1 || m === J)
      if (d === J || l === J ? Y = F : Y = F + 1, ne = i.position - i.lineStart, I === 1) if (f && (Ge(i, ne) || He(i, ne, Y)) || Oe(i, Y)) G = !0;
      else {
        const xe = i.input.charCodeAt(i.position);
        K !== null && ee && !f && xe !== 124 && xe !== 62 && Re(i, K, K.position - K.lineStart, Y) || q && je(i, Y) || it(i, Y) || ue(i, Y) ? G = !0 : Me(i) ? (G = !0, (i.tag !== null || i.anchor !== null) && k(i, "alias node should not have any properties")) : rt(i, Y, d === J) && (G = !0, i.tag === null && (i.tag = "?")), i.anchor !== null && w(i, i.anchor, i.result);
      }
      else I === 0 && (G = f && Ge(i, ne));
    if (i.tag === null)
      i.anchor !== null && w(i, i.anchor, i.result);
    else if (i.tag === "?") {
      i.result !== null && i.kind !== "scalar" && k(i, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + i.kind + '"');
      for (let xe = 0, Ne = i.implicitTypes.length; xe < Ne; xe += 1)
        if (re = i.implicitTypes[xe], re.resolve(i.result)) {
          i.result = re.construct(i.result), i.tag = re.tag, i.anchor !== null && w(i, i.anchor, i.result);
          break;
        }
    } else if (i.tag !== "!") {
      if (s.call(i.typeMap[i.kind || "fallback"], i.tag)) re = i.typeMap[i.kind || "fallback"][i.tag];
      else {
        re = null;
        const xe = i.typeMap.multi[i.kind || "fallback"];
        for (let Ne = 0, qe = xe.length; Ne < qe; Ne += 1) if (i.tag.slice(0, xe[Ne].tag.length) === xe[Ne].tag) {
          re = xe[Ne];
          break;
        }
      }
      re || k(i, "unknown tag !<" + i.tag + ">"), i.result !== null && re.kind !== i.kind && k(i, "unacceptable node kind for !<" + i.tag + '> tag; it should be "' + re.kind + '", not "' + i.kind + '"'), re.resolve(i.result, i.tag) ? (i.result = re.construct(i.result, i.tag), i.anchor !== null && w(i, i.anchor, i.result)) : k(i, "cannot resolve a node with !<" + i.tag + "> explicit tag");
    }
    return i.listener !== null && i.listener("close", i), i.depth -= 1, i.tag !== null || i.anchor !== null || G;
  }
  function ut(i) {
    const F = i.position;
    let J = !1, b;
    for (i.version = null, i.checkLineBreaks = i.legacy, i.tagMap = /* @__PURE__ */ Object.create(null), i.anchorMap = /* @__PURE__ */ Object.create(null); (b = i.input.charCodeAt(i.position)) !== 0 && (Le(i, !0, -1), b = i.input.charCodeAt(i.position), !(i.lineIndent > 0 || b !== 37)); ) {
      J = !0, b = i.input.charCodeAt(++i.position);
      let M = i.position;
      for (; b !== 0 && !T(b); ) b = i.input.charCodeAt(++i.position);
      const q = i.input.slice(M, i.position), f = [];
      for (q.length < 1 && k(i, "directive name must not be less than one character in length"); b !== 0; ) {
        for (; P(b); ) b = i.input.charCodeAt(++i.position);
        if (b === 35) {
          do
            b = i.input.charCodeAt(++i.position);
          while (b !== 0 && !oe(b));
          break;
        }
        if (oe(b)) break;
        for (M = i.position; b !== 0 && !T(b); ) b = i.input.charCodeAt(++i.position);
        f.push(i.input.slice(M, i.position));
      }
      b !== 0 && ke(i), s.call(be, q) ? be[q](i, q, f) : A(i, 'unknown document directive "' + q + '"');
    }
    if (Le(i, !0, -1), i.lineIndent === 0 && i.input.charCodeAt(i.position) === 45 && i.input.charCodeAt(i.position + 1) === 45 && i.input.charCodeAt(i.position + 2) === 45 ? (i.position += 3, Le(i, !0, -1)) : J && k(i, "directives end mark is expected"), Je(i, i.lineIndent - 1, m, !1, !0), Le(i, !0, -1), i.checkLineBreaks && O.test(i.input.slice(F, i.position)) && A(i, "non-ASCII line breaks are interpreted as content"), i.documents.push(i.result), i.position === i.lineStart && Ve(i)) {
      i.input.charCodeAt(i.position) === 46 && (i.position += 3, Le(i, !0, -1));
      return;
    }
    i.position < i.length - 1 && k(i, "end of the stream or a document separator is expected");
  }
  function st(i, F) {
    i = String(i), F = F || {}, i.length !== 0 && (i.charCodeAt(i.length - 1) !== 10 && i.charCodeAt(i.length - 1) !== 13 && (i += `
`), i.charCodeAt(0) === 65279 && (i = i.slice(1)));
    const J = new W(i, F), b = i.indexOf("\0");
    for (b !== -1 && (J.position = b, k(J, "null byte is not allowed in input")), J.input += "\0"; J.input.charCodeAt(J.position) === 32; )
      J.lineIndent += 1, J.position += 1;
    for (; J.position < J.length - 1; ) ut(J);
    return J.documents;
  }
  function lt(i, F, J) {
    F !== null && typeof F == "object" && typeof J > "u" && (J = F, F = null);
    const b = st(i, J);
    if (typeof F != "function") return b;
    for (let M = 0, q = b.length; M < q; M += 1) F(b[M]);
  }
  function ft(i, F) {
    const J = st(i, F);
    if (J.length !== 0) {
      if (J.length === 1) return J[0];
      throw new r("expected a single document in the stream, but found more");
    }
  }
  t.exports.loadAll = lt, t.exports.load = ft;
}), ea = /* @__PURE__ */ ot((e, t) => {
  var n = Zt(), r = Xt(), o = Xn(), a = Object.prototype.toString, s = Object.prototype.hasOwnProperty, d = 65279, l = 9, p = 10, m = 13, h = 32, g = 33, v = 34, E = 35, O = 37, H = 38, C = 39, _ = 42, R = 44, oe = 45, P = 58, T = 61, le = 62, Se = 63, $e = 64, S = 91, he = 93, Be = 96, Ie = 123, B = 124, D = 125, W = {};
  W[0] = "\\0", W[7] = "\\a", W[8] = "\\b", W[9] = "\\t", W[10] = "\\n", W[11] = "\\v", W[12] = "\\f", W[13] = "\\r", W[27] = "\\e", W[34] = '\\"', W[92] = "\\\\", W[133] = "\\N", W[160] = "\\_", W[8232] = "\\L", W[8233] = "\\P";
  var Z = [
    "y",
    "Y",
    "yes",
    "Yes",
    "YES",
    "on",
    "On",
    "ON",
    "n",
    "N",
    "no",
    "No",
    "NO",
    "off",
    "Off",
    "OFF"
  ], k = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function A(f, I) {
    if (I === null) return {};
    const U = {}, G = Object.keys(I);
    for (let K = 0, re = G.length; K < re; K += 1) {
      let Y = G[K], ne = String(I[Y]);
      Y.slice(0, 2) === "!!" && (Y = "tag:yaml.org,2002:" + Y.slice(2));
      const ee = f.compiledTypeMap.fallback[Y];
      ee && s.call(ee.styleAliases, ne) && (ne = ee.styleAliases[ne]), U[Y] = ne;
    }
    return U;
  }
  function w(f) {
    let I, U;
    const G = f.toString(16).toUpperCase();
    if (f <= 255)
      I = "x", U = 2;
    else if (f <= 65535)
      I = "u", U = 4;
    else if (f <= 4294967295)
      I = "U", U = 8;
    else throw new r("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + I + n.repeat("0", U - G.length) + G;
  }
  var V = 1, X = 2;
  function Ee(f) {
    this.schema = f.schema || o, this.indent = Math.max(1, f.indent || 2), this.noArrayIndent = f.noArrayIndent || !1, this.skipInvalid = f.skipInvalid || !1, this.flowLevel = n.isNothing(f.flowLevel) ? -1 : f.flowLevel, this.styleMap = A(this.schema, f.styles || null), this.sortKeys = f.sortKeys || !1, this.lineWidth = f.lineWidth || 80, this.noRefs = f.noRefs || !1, this.noCompatMode = f.noCompatMode || !1, this.condenseFlow = f.condenseFlow || !1, this.quotingType = f.quotingType === '"' ? X : V, this.forceQuotes = f.forceQuotes || !1, this.replacer = typeof f.replacer == "function" ? f.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function _e(f, I) {
    const U = n.repeat(" ", I);
    let G = 0, K = "";
    const re = f.length;
    for (; G < re; ) {
      let Y;
      const ne = f.indexOf(`
`, G);
      ne === -1 ? (Y = f.slice(G), G = re) : (Y = f.slice(G, ne + 1), G = ne + 1), Y.length && Y !== `
` && (K += U), K += Y;
    }
    return K;
  }
  function Pe(f, I) {
    return `
` + n.repeat(" ", f.indent * I);
  }
  function be(f, I) {
    for (let U = 0, G = f.implicitTypes.length; U < G; U += 1) if (f.implicitTypes[U].resolve(I)) return !0;
    return !1;
  }
  function Te(f) {
    return f === h || f === l;
  }
  function Fe(f) {
    return f >= 32 && f <= 126 || f >= 161 && f <= 55295 && f !== 8232 && f !== 8233 || f >= 57344 && f <= 65533 && f !== d || f >= 65536 && f <= 1114111;
  }
  function De(f) {
    return Fe(f) && f !== d && f !== m && f !== p;
  }
  function ke(f, I, U) {
    const G = De(f), K = G && !Te(f);
    return (U ? G : G && f !== R && f !== S && f !== he && f !== Ie && f !== D) && f !== E && !(I === P && !K) || De(I) && !Te(I) && f === E || I === P && K;
  }
  function Le(f) {
    return Fe(f) && f !== d && !Te(f) && f !== oe && f !== Se && f !== P && f !== R && f !== S && f !== he && f !== Ie && f !== D && f !== E && f !== H && f !== _ && f !== g && f !== B && f !== T && f !== le && f !== C && f !== v && f !== O && f !== $e && f !== Be;
  }
  function Ve(f) {
    return !Te(f) && f !== P;
  }
  function Ue(f, I) {
    const U = f.charCodeAt(I);
    let G;
    return U >= 55296 && U <= 56319 && I + 1 < f.length && (G = f.charCodeAt(I + 1), G >= 56320 && G <= 57343) ? (U - 55296) * 1024 + G - 56320 + 65536 : U;
  }
  function rt(f) {
    return /^\n* /.test(f);
  }
  var it = 1, ue = 2, Oe = 3, je = 4, Ge = 5;
  function He(f, I, U, G, K, re, Y, ne) {
    let ee, xe = 0, Ne = null, qe = !1, et = !1;
    const jt = G !== -1;
    let Ct = -1, It = Le(Ue(f, 0)) && Ve(Ue(f, f.length - 1));
    if (I || Y) for (ee = 0; ee < f.length; xe >= 65536 ? ee += 2 : ee++) {
      if (xe = Ue(f, ee), !Fe(xe)) return Ge;
      It = It && ke(xe, Ne, ne), Ne = xe;
    }
    else {
      for (ee = 0; ee < f.length; xe >= 65536 ? ee += 2 : ee++) {
        if (xe = Ue(f, ee), xe === p)
          qe = !0, jt && (et = et || ee - Ct - 1 > G && f[Ct + 1] !== " ", Ct = ee);
        else if (!Fe(xe)) return Ge;
        It = It && ke(xe, Ne, ne), Ne = xe;
      }
      et = et || jt && ee - Ct - 1 > G && f[Ct + 1] !== " ";
    }
    return !qe && !et ? It && !Y && !K(f) ? it : re === X ? Ge : ue : U > 9 && rt(f) ? Ge : Y ? re === X ? Ge : ue : et ? je : Oe;
  }
  function ct(f, I, U, G, K) {
    f.dump = function() {
      if (I.length === 0) return f.quotingType === X ? '""' : "''";
      if (!f.noCompatMode && (Z.indexOf(I) !== -1 || k.test(I)))
        return f.quotingType === X ? '"' + I + '"' : "'" + I + "'";
      const re = f.indent * Math.max(1, U), Y = f.lineWidth === -1 ? -1 : Math.max(Math.min(f.lineWidth, 40), f.lineWidth - re), ne = G || f.flowLevel > -1 && U >= f.flowLevel;
      function ee(xe) {
        return be(f, xe);
      }
      switch (He(I, ne, f.indent, Y, ee, f.quotingType, f.forceQuotes && !G, K)) {
        case it:
          return I;
        case ue:
          return "'" + I.replace(/'/g, "''") + "'";
        case Oe:
          return "|" + at(I, f.indent) + Me(_e(I, re));
        case je:
          return ">" + at(I, f.indent) + Me(_e(Re(I, Y), re));
        case Ge:
          return '"' + ut(I) + '"';
        default:
          throw new r("impossible error: invalid scalar style");
      }
    }();
  }
  function at(f, I) {
    const U = rt(f) ? String(I) : "", G = f[f.length - 1] === `
`;
    return U + (G && (f[f.length - 2] === `
` || f === `
`) ? "+" : G ? "" : "-") + `
`;
  }
  function Me(f) {
    return f[f.length - 1] === `
` ? f.slice(0, -1) : f;
  }
  function Re(f, I) {
    const U = /(\n+)([^\n]*)/g;
    let G = function() {
      let ne = f.indexOf(`
`);
      return ne = ne !== -1 ? ne : f.length, U.lastIndex = ne, Je(f.slice(0, ne), I);
    }(), K = f[0] === `
` || f[0] === " ", re, Y;
    for (; Y = U.exec(f); ) {
      const ne = Y[1], ee = Y[2];
      re = ee[0] === " ", G += ne + (!K && !re && ee !== "" ? `
` : "") + Je(ee, I), K = re;
    }
    return G;
  }
  function Je(f, I) {
    if (f === "" || f[0] === " ") return f;
    const U = / [^ ]/g;
    let G, K = 0, re, Y = 0, ne = 0, ee = "";
    for (; G = U.exec(f); )
      ne = G.index, ne - K > I && (re = Y > K ? Y : ne, ee += `
` + f.slice(K, re), K = re + 1), Y = ne;
    return ee += `
`, f.length - K > I && Y > K ? ee += f.slice(K, Y) + `
` + f.slice(Y + 1) : ee += f.slice(K), ee.slice(1);
  }
  function ut(f) {
    let I = "", U = 0;
    for (let G = 0; G < f.length; U >= 65536 ? G += 2 : G++) {
      U = Ue(f, G);
      const K = W[U];
      !K && Fe(U) ? (I += f[G], U >= 65536 && (I += f[G + 1])) : I += K || w(U);
    }
    return I;
  }
  function st(f, I, U) {
    let G = "";
    const K = f.tag;
    for (let re = 0, Y = U.length; re < Y; re += 1) {
      let ne = U[re];
      f.replacer && (ne = f.replacer.call(U, String(re), ne)), (J(f, I, ne, !1, !1) || typeof ne > "u" && J(f, I, null, !1, !1)) && (G !== "" && (G += "," + (f.condenseFlow ? "" : " ")), G += f.dump);
    }
    f.tag = K, f.dump = "[" + G + "]";
  }
  function lt(f, I, U, G) {
    let K = "";
    const re = f.tag;
    for (let Y = 0, ne = U.length; Y < ne; Y += 1) {
      let ee = U[Y];
      f.replacer && (ee = f.replacer.call(U, String(Y), ee)), (J(f, I + 1, ee, !0, !0, !1, !0) || typeof ee > "u" && J(f, I + 1, null, !0, !0, !1, !0)) && ((!G || K !== "") && (K += Pe(f, I)), f.dump && p === f.dump.charCodeAt(0) ? K += "-" : K += "- ", K += f.dump);
    }
    f.tag = re, f.dump = K || "[]";
  }
  function ft(f, I, U) {
    let G = "";
    const K = f.tag, re = Object.keys(U);
    for (let Y = 0, ne = re.length; Y < ne; Y += 1) {
      let ee = "";
      G !== "" && (ee += ", "), f.condenseFlow && (ee += '"');
      const xe = re[Y];
      let Ne = U[xe];
      f.replacer && (Ne = f.replacer.call(U, xe, Ne)), J(f, I, xe, !1, !1) && (f.dump.length > 1024 && (ee += "? "), ee += f.dump + (f.condenseFlow ? '"' : "") + ":" + (f.condenseFlow ? "" : " "), J(f, I, Ne, !1, !1) && (ee += f.dump, G += ee));
    }
    f.tag = K, f.dump = "{" + G + "}";
  }
  function i(f, I, U, G) {
    let K = "";
    const re = f.tag, Y = Object.keys(U);
    if (f.sortKeys === !0) Y.sort();
    else if (typeof f.sortKeys == "function") Y.sort(f.sortKeys);
    else if (f.sortKeys) throw new r("sortKeys must be a boolean or a function");
    for (let ne = 0, ee = Y.length; ne < ee; ne += 1) {
      let xe = "";
      (!G || K !== "") && (xe += Pe(f, I));
      const Ne = Y[ne];
      let qe = U[Ne];
      if (f.replacer && (qe = f.replacer.call(U, Ne, qe)), !J(f, I + 1, Ne, !0, !0, !0)) continue;
      const et = f.tag !== null && f.tag !== "?" || f.dump && f.dump.length > 1024;
      et && (f.dump && p === f.dump.charCodeAt(0) ? xe += "?" : xe += "? "), xe += f.dump, et && (xe += Pe(f, I)), J(f, I + 1, qe, !0, et) && (f.dump && p === f.dump.charCodeAt(0) ? xe += ":" : xe += ": ", xe += f.dump, K += xe);
    }
    f.tag = re, f.dump = K || "{}";
  }
  function F(f, I, U) {
    const G = U ? f.explicitTypes : f.implicitTypes;
    for (let K = 0, re = G.length; K < re; K += 1) {
      const Y = G[K];
      if ((Y.instanceOf || Y.predicate) && (!Y.instanceOf || typeof I == "object" && I instanceof Y.instanceOf) && (!Y.predicate || Y.predicate(I))) {
        if (U ? Y.multi && Y.representName ? f.tag = Y.representName(I) : f.tag = Y.tag : f.tag = "?", Y.represent) {
          const ne = f.styleMap[Y.tag] || Y.defaultStyle;
          let ee;
          if (a.call(Y.represent) === "[object Function]") ee = Y.represent(I, ne);
          else if (s.call(Y.represent, ne)) ee = Y.represent[ne](I, ne);
          else throw new r("!<" + Y.tag + '> tag resolver accepts not "' + ne + '" style');
          f.dump = ee;
        }
        return !0;
      }
    }
    return !1;
  }
  function J(f, I, U, G, K, re, Y) {
    f.tag = null, f.dump = U, F(f, U, !1) || F(f, U, !0);
    const ne = a.call(f.dump), ee = G;
    G && (G = f.flowLevel < 0 || f.flowLevel > I);
    const xe = ne === "[object Object]" || ne === "[object Array]";
    let Ne, qe;
    if (xe && (Ne = f.duplicates.indexOf(U), qe = Ne !== -1), (f.tag !== null && f.tag !== "?" || qe || f.indent !== 2 && I > 0) && (K = !1), qe && f.usedDuplicates[Ne]) f.dump = "*ref_" + Ne;
    else {
      if (xe && qe && !f.usedDuplicates[Ne] && (f.usedDuplicates[Ne] = !0), ne === "[object Object]") G && Object.keys(f.dump).length !== 0 ? (i(f, I, f.dump, K), qe && (f.dump = "&ref_" + Ne + f.dump)) : (ft(f, I, f.dump), qe && (f.dump = "&ref_" + Ne + " " + f.dump));
      else if (ne === "[object Array]") G && f.dump.length !== 0 ? (f.noArrayIndent && !Y && I > 0 ? lt(f, I - 1, f.dump, K) : lt(f, I, f.dump, K), qe && (f.dump = "&ref_" + Ne + f.dump)) : (st(f, I, f.dump), qe && (f.dump = "&ref_" + Ne + " " + f.dump));
      else if (ne === "[object String]")
        f.tag !== "?" && ct(f, f.dump, I, re, ee);
      else {
        if (ne === "[object Undefined]") return !1;
        if (f.skipInvalid) return !1;
        throw new r("unacceptable kind of an object to dump " + ne);
      }
      if (f.tag !== null && f.tag !== "?") {
        let et = encodeURI(f.tag[0] === "!" ? f.tag.slice(1) : f.tag).replace(/!/g, "%21");
        f.tag[0] === "!" ? et = "!" + et : et.slice(0, 18) === "tag:yaml.org,2002:" ? et = "!!" + et.slice(18) : et = "!<" + et + ">", f.dump = et + " " + f.dump;
      }
    }
    return !0;
  }
  function b(f, I) {
    const U = [], G = [];
    M(f, U, G);
    const K = G.length;
    for (let re = 0; re < K; re += 1) I.duplicates.push(U[G[re]]);
    I.usedDuplicates = new Array(K);
  }
  function M(f, I, U) {
    if (f !== null && typeof f == "object") {
      const G = I.indexOf(f);
      if (G !== -1)
        U.indexOf(G) === -1 && U.push(G);
      else if (I.push(f), Array.isArray(f)) for (let K = 0, re = f.length; K < re; K += 1) M(f[K], I, U);
      else {
        const K = Object.keys(f);
        for (let re = 0, Y = K.length; re < Y; re += 1) M(f[K[re]], I, U);
      }
    }
  }
  function q(f, I) {
    I = I || {};
    const U = new Ee(I);
    U.noRefs || b(f, U);
    let G = f;
    return U.replacer && (G = U.replacer.call({ "": G }, "", G)), J(U, 0, G, !0, !0) ? U.dump + `
` : "";
  }
  t.exports.dump = q;
}), Sr = /* @__PURE__ */ Xi((/* @__PURE__ */ ot((e, t) => {
  var n = Ji(), r = ea();
  function o(a, s) {
    return function() {
      throw new Error("Function yaml." + a + " is removed in js-yaml 4. Use yaml." + s + " instead, which is now safe by default.");
    };
  }
  t.exports.Type = mt(), t.exports.Schema = cr(), t.exports.FAILSAFE_SCHEMA = ur(), t.exports.JSON_SCHEMA = yr(), t.exports.CORE_SCHEMA = br(), t.exports.DEFAULT_SCHEMA = Xn(), t.exports.load = n.load, t.exports.loadAll = n.loadAll, t.exports.dump = r.dump, t.exports.YAMLException = Xt(), t.exports.types = {
    binary: wr(),
    float: mr(),
    map: pr(),
    null: fr(),
    pairs: kr(),
    set: Mr(),
    timestamp: xr(),
    bool: hr(),
    int: gr(),
    merge: vr(),
    omap: _r(),
    seq: dr(),
    str: lr()
  }, t.exports.safeLoad = o("safeLoad", "load"), t.exports.safeLoadAll = o("safeLoadAll", "loadAll"), t.exports.safeDump = o("safeDump", "dump");
}))()), { Type: Dl, Schema: Rl, FAILSAFE_SCHEMA: Fl, JSON_SCHEMA: Hl, CORE_SCHEMA: Wl, DEFAULT_SCHEMA: jl, load: Gl, loadAll: Vl, dump: ql, YAMLException: Ul, types: Yl, safeLoad: Kl, safeLoadAll: Zl, safeDump: Xl } = Sr.default, ta = Sr.default;
const na = [
  { test: /https/i, protocol: "HTTPS" },
  { test: /\bhttp\b/i, protocol: "HTTP" },
  { test: /\bsql\b/i, protocol: "SQL" }
], oa = [
  { test: /pub\/?sub/i, flow: "event_publish" },
  { test: /\bsqs\b/i, flow: "message_send" },
  { test: /replication/i, flow: "replication" },
  { test: /\bsync\b/i, flow: "sync" },
  { test: /\bmetrics?\b|metric export/i, flow: "monitoring" },
  { test: /\blogs?\b|logging/i, flow: "logging" },
  { test: /\bscans?\b|security scan/i, flow: "security_scan" }
];
function ra(e) {
  const t = e.label;
  if (!t) return;
  const n = e.inferred ?? [];
  if (e.protocol === void 0) {
    const r = na.find((o) => o.test.test(t));
    r && (e.protocol = r.protocol, n.push("protocol"));
  }
  if (e.flow === void 0) {
    const r = oa.find((o) => o.test.test(t));
    r && (e.flow = r.flow, n.push("flow"));
  }
  if (/jwt/i.test(t)) {
    const r = e.auth ?? {};
    r.token === void 0 && (r.token = "JWT", r.inferred = [...r.inferred ?? [], "token"], e.auth = r, n.push("auth.token"));
  }
  if (/oauth/i.test(t)) {
    const r = e.auth ?? {};
    r.method === void 0 && (r.method = "oauth", r.inferred = [...r.inferred ?? [], "method"], e.auth = r, n.push("auth.method"));
  }
  /vpn/i.test(t) && (e.networkPath === void 0 && (e.networkPath = ["vpn"], n.push("networkPath")), e.boundaryCrossing === void 0 && (e.boundaryCrossing = { crosses: [], reviewed: !1 }, n.push("boundaryCrossing"))), n.length > 0 && (e.inferred = n);
}
function Qe(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Ae(e) {
  return typeof e == "string" ? e : void 0;
}
function Bt(e) {
  if (!(typeof e != "number" || !Number.isFinite(e)))
    return e;
}
function gt(e) {
  if (Array.isArray(e)) return e.filter((t) => typeof t == "string");
  if (typeof e == "string") return [e];
}
function Ar(e) {
  if (!Qe(e)) return;
  const t = Object.entries(e).filter((n) => typeof n[1] == "string");
  return t.length > 0 ? Object.fromEntries(t) : void 0;
}
function ia(e) {
  if (typeof e == "string") return e;
  if (!Qe(e)) return;
  const t = Ae(e.type), n = Ae(e.id);
  return t && n ? { type: t, id: n } : void 0;
}
function aa(e) {
  if (typeof e == "boolean")
    return e ? { crosses: [], reviewed: !0 } : { crosses: [], reviewed: !0, assertedFalse: !0 };
  const t = gt(e);
  if (t) return { crosses: t, reviewed: !0 };
}
function sa(e) {
  if (Qe(e))
    return {
      method: Ae(e.method),
      token: Ae(e.token),
      issuer: Ae(e.issuer),
      audience: Ae(e.audience),
      validatedBy: Ae(e.validatedBy),
      recipient: Ae(e.recipient),
      scopes: gt(e.scopes),
      claims: e.claims
    };
}
function ca(e) {
  if (!Qe(e)) return;
  const t = {
    device: Ae(e.device),
    width: Bt(e.width),
    height: Bt(e.height)
  };
  return t.device || t.width !== void 0 || t.height !== void 0 ? t : void 0;
}
function la(e) {
  if (!Qe(e)) return;
  const t = Bt(e.x), n = Bt(e.y), r = Bt(e.width), o = Bt(e.height);
  return t !== void 0 && n !== void 0 && r !== void 0 && o !== void 0 ? { x: t, y: n, width: r, height: o } : void 0;
}
function da(e) {
  if (!Qe(e)) return;
  const t = {
    type: Ae(e.type),
    duration: Bt(e.duration)
  };
  return t.type || t.duration !== void 0 ? t : void 0;
}
function Pn(e) {
  if (!Qe(e)) return;
  const t = {
    added: Ae(e.added),
    removed: Ae(e.removed),
    states: Ar(e.states)
  };
  return t.added !== void 0 || t.removed !== void 0 || t.states !== void 0 ? t : void 0;
}
function pa(e, t) {
  const n = [...e.errors], r = [...e.warnings];
  let o = {};
  if (t.trim() !== "") {
    let k;
    try {
      k = ta.load(t);
    } catch (A) {
      n.push(fe("invalid_yaml", `Invalid YAML metadata: ${A.message}`)), k = void 0;
    }
    k != null && (Qe(k) ? o = k : n.push(fe("metadata_not_object", "Metadata section must be a YAML mapping.")));
  }
  const a = [], s = /* @__PURE__ */ new Map();
  for (const k of e.nodes.values()) {
    const A = { id: k.id, label: k.label, shape: k.shape };
    a.push(A), s.set(A.id, A);
  }
  const d = Qe(o.nodes) ? o.nodes : {};
  for (const [k, A] of Object.entries(d)) {
    if (!Qe(A)) continue;
    let w = s.get(k);
    w || (w = { id: k, label: Ae(A.label) ?? k, shape: "rectangle" }, a.push(w), s.set(k, w), r.push(fe("metadata_node_not_in_graph", `Metadata node "${k}" is not present in the graph.`, { type: "node", id: k }))), A.label !== void 0 && (w.label = Ae(A.label) ?? w.label), w.zone = Ae(A.zone), w.layer = Ae(A.layer), w.kind = Ae(A.kind), w.provider = Ae(A.provider), w.principal = Ae(A.principal), w.placement = Ar(A.placement), w.contains = gt(A.contains), w.tags = gt(A.tags), w.description = Ae(A.description), w.androidComponent = Ae(A.androidComponent), w.androidLayer = Ae(A.androidLayer), w.image = Ae(A.image), w.frame = ca(A.frame), w.lifecycle = Pn(A.lifecycle);
  }
  const l = [], p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Map(), h = (k, A) => {
    const w = `${k}__${A}`;
    let V = m.get(w) ?? 0, X = `${w}__${V}`;
    for (; p.has(X); ) X = `${w}__${++V}`;
    return m.set(w, V + 1), p.add(X), X;
  }, g = e.edges.map((k) => ({
    id: "",
    from: k.from,
    to: k.to,
    pairKey: `${k.from}->${k.to}`,
    source: "graph",
    label: k.label,
    graphLabel: k.label
  })), v = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set(), O = (k, A) => {
    const w = Ae(A.label);
    w !== void 0 && (k.label = w), k.flow = Ae(A.flow) ?? k.flow, k.protocol = Ae(A.protocol) ?? k.protocol, k.auth = sa(A.auth) ?? k.auth, k.principal = Ae(A.principal) ?? k.principal, A.data !== void 0 && (k.data = A.data, k.dataIds = gt(A.data) ?? k.dataIds), k.networkPath = gt(A.networkPath) ?? k.networkPath, k.boundaryCrossing = aa(A.boundaryCrossing) ?? k.boundaryCrossing, k.direction = Ae(A.direction) ?? k.direction, k.trigger = Ae(A.trigger) ?? k.trigger, k.hotspot = la(A.hotspot) ?? k.hotspot, k.transition = da(A.transition) ?? k.transition, k.lifecycle = Pn(A.lifecycle) ?? k.lifecycle, k.tags = gt(A.tags) ?? k.tags, k.description = Ae(A.description) ?? k.description;
  }, H = /^\s*([A-Za-z][A-Za-z0-9_-]*)\s*->\s*([A-Za-z][A-Za-z0-9_-]*)\s*$/, C = Qe(o.edges) ? o.edges : {};
  for (const [k, A] of Object.entries(C)) {
    if (!Qe(A)) continue;
    const w = H.exec(k);
    if (w) {
      const Pe = w[1], be = w[2], Te = g.filter((De) => De.from === Pe && De.to === be && !E.has(De));
      Te.length > 1 && r.push(fe("edge_pair_ambiguous", `Pair key "${k}" matches ${Te.length} graph edges; use an explicit edge id.`, { type: "edge", id: k }));
      const Fe = Te[0];
      if (Fe)
        E.add(Fe), Fe.source = "graph+metadata", O(Fe, A);
      else {
        const De = { id: h(Pe, be), from: Pe, to: be, pairKey: k.replace(/\s/g, ""), source: "metadata" };
        O(De, A), l.push(De);
      }
      continue;
    }
    const V = Ae(A.from), X = Ae(A.to);
    if (!V || !X) {
      n.push(fe("edge_missing_endpoint", `Edge "${k}" must declare both from and to.`, { type: "edge", id: k }));
      continue;
    }
    const Ee = { id: k, from: V, to: X, pairKey: `${V}->${X}`, source: "metadata" };
    O(Ee, A);
    const _e = g.find((Pe) => !v.has(Pe) && !E.has(Pe) && Pe.from === V && Pe.to === X);
    _e && (v.add(_e), Ee.source = "graph+metadata", Ee.graphLabel = _e.graphLabel, Ee.label === void 0 && (Ee.label = _e.label)), p.add(k), l.push(Ee);
  }
  for (const k of g)
    v.has(k) || (k.id = h(k.from, k.to), l.push(k));
  for (const k of l) ra(k);
  const _ = [], R = Qe(o.zones) ? o.zones : {};
  for (const [k, A] of Object.entries(R))
    Qe(A) && _.push({
      id: k,
      label: Ae(A.label),
      kind: Ae(A.kind),
      provider: Ae(A.provider),
      parent: Ae(A.parent),
      contains: gt(A.contains),
      trustLevel: Ae(A.trustLevel),
      owner: Ae(A.owner),
      description: Ae(A.description),
      lifecycle: Pn(A.lifecycle)
    });
  const oe = [], P = Qe(o.boundaries) ? o.boundaries : {};
  for (const [k, A] of Object.entries(P))
    Qe(A) && oe.push({
      id: k,
      label: Ae(A.label),
      kind: Ae(A.kind),
      contains: gt(A.contains),
      zone: Ae(A.zone),
      description: Ae(A.description)
    });
  const T = [], le = Qe(o.identities) ? o.identities : {};
  for (const [k, A] of Object.entries(le))
    Qe(A) && T.push({
      id: k,
      kind: Ae(A.kind),
      provider: Ae(A.provider),
      attachedTo: typeof A.attachedTo == "string" ? A.attachedTo : gt(A.attachedTo),
      description: Ae(A.description)
    });
  const Se = [], $e = Qe(o.permissions) ? o.permissions : {};
  for (const [k, A] of Object.entries($e)) {
    if (!Qe(A)) continue;
    const w = Ae(A.principal), V = Ae(A.action), X = ia(A.resource);
    (!w || !V || !X) && r.push(fe("permission_incomplete", `Permission "${k}" is missing principal, action, or resource.`, { type: "permission", id: k })), Se.push({
      id: k,
      principal: w ?? "",
      action: V ?? "",
      resource: X ?? "",
      effect: Ae(A.effect),
      role: Ae(A.role),
      condition: A.condition,
      description: Ae(A.description)
    });
  }
  const S = [], he = Qe(o.data) ? o.data : {};
  for (const [k, A] of Object.entries(he))
    Qe(A) && S.push({
      id: k,
      label: Ae(A.label),
      classification: Ae(A.classification),
      storedIn: gt(A.storedIn),
      processedBy: gt(A.processedBy),
      flows: gt(A.flows),
      storage: Ae(A.storage),
      retention: Ae(A.retention),
      description: Ae(A.description)
    });
  const Be = [], Ie = Qe(o.scenarios) ? o.scenarios : {};
  for (const [k, A] of Object.entries(Ie)) {
    if (!Qe(A)) continue;
    const w = Ae(A.start), V = gt(A.steps);
    (!w || !V) && r.push(fe("scenario_incomplete", `Scenario "${k}" is missing start or steps.`, { type: "view", id: k })), Be.push({
      id: k,
      label: Ae(A.label),
      start: w ?? "",
      steps: V ?? [],
      description: Ae(A.description)
    });
  }
  let B;
  if (o.timeline !== void 0) {
    const k = { type: "view", id: "timeline" };
    if (!Qe(o.timeline))
      r.push(fe("timeline_empty", "timeline must be a mapping with a phases section.", k));
    else {
      const A = o.timeline, w = [], V = /* @__PURE__ */ new Map(), X = Qe(A.phases) ? A.phases : {};
      for (const [Ee, _e] of Object.entries(X)) {
        const Pe = Qe(_e) ? _e : {}, be = {
          id: Ee,
          label: Ae(Pe.label),
          description: Ae(Pe.description),
          at: Ae(Pe.at)
        };
        w.push(be), V.set(Ee, be);
      }
      if (w.length === 0)
        r.push(fe("timeline_empty", "timeline declares no phases; it is ignored.", k));
      else {
        let Ee = w;
        const _e = gt(A.order);
        if (_e) {
          const be = [], Te = /* @__PURE__ */ new Set();
          for (const De of _e) {
            const ke = V.get(De);
            if (!ke) {
              n.push(fe("timeline_unknown_order_ref", `timeline.order references unknown phase "${De}".`, k));
              continue;
            }
            if (Te.has(De)) {
              r.push(fe("timeline_order_duplicate", `timeline.order lists phase "${De}" more than once.`, k));
              continue;
            }
            Te.add(De), be.push(ke);
          }
          const Fe = w.filter((De) => !Te.has(De.id));
          Fe.length > 0 && r.push(fe("timeline_order_incomplete", `timeline.order omits phases: ${Fe.map((De) => De.id).join(", ")}. They are appended in declaration order.`, k)), Ee = [...be, ...Fe];
        }
        let Pe = Ae(A.default);
        Pe !== void 0 && !V.has(Pe) && (r.push(fe("timeline_unknown_default", `timeline.default "${Pe}" is not a declared phase; falling back to "${Ee[0].id}".`, k)), Pe = void 0), B = {
          label: Ae(A.label),
          phases: Ee,
          default: Pe
        };
      }
    }
  }
  ua({ nodes: a, edges: l, zones: _, boundaries: oe, data: S, warnings: r, errors: n });
  const D = Qe(o.layout) ? o.layout : void 0, W = Qe(o.view) ? o.view : void 0;
  return {
    version: Zo,
    direction: e.direction,
    title: Ae(o.title),
    description: Ae(o.description),
    mode: Ae(o.mode),
    profile: Ae(o.profile) ?? Ae(o.architecture),
    graph: {
      direction: e.direction,
      subgraphs: Object.fromEntries(e.subgraphs.map((k) => [
        k.id,
        { id: k.id, label: k.label, members: [...k.members], ...k.parent ? { parent: k.parent } : {} }
      ]))
    },
    nodes: a,
    edges: l,
    zones: _,
    boundaries: oe,
    identities: T,
    permissions: Se,
    data: S,
    scenarios: Be,
    timeline: B,
    layout: D,
    view: W,
    diagnostics: [],
    warnings: r,
    errors: n,
    suggestions: [],
    infos: []
  };
}
function ua({
  nodes: e,
  edges: t,
  zones: n,
  boundaries: r,
  data: o,
  warnings: a,
  errors: s
}) {
  var H, C;
  const d = new Set(e.map((_) => _.id)), l = new Set(n.map((_) => _.id)), p = new Set(r.map((_) => _.id)), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const _ of n) {
    _.resolvedContains = [];
    for (const R of _.contains ?? []) {
      const oe = l.has(R), P = d.has(R);
      if (oe && P && a.push(fe("ambiguous_reference", `Zone "${_.id}" contains ambiguous reference "${R}".`, { type: "zone", id: _.id })), oe) {
        _.resolvedContains.push({ type: "zone", id: R });
        const T = h.get(R) ?? [];
        T.push(_.id), h.set(R, T);
      } else if (P) {
        _.resolvedContains.push({ type: "node", id: R });
        const T = m.get(R) ?? [];
        T.push(_.id), m.set(R, T);
      }
    }
  }
  for (const _ of n) {
    const R = h.get(_.id) ?? [];
    if (_.parent && !l.has(_.parent) && a.push(fe("zone_parent_unknown", `Zone "${_.id}" declares unknown parent zone "${_.parent}".`, { type: "zone", id: _.id })), R.length > 1 && s.push(fe("zone_parent_conflict", `Zone "${_.id}" is contained by multiple parent zones (${R.join(", ")}).`, { type: "zone", id: _.id })), _.parent && R.length > 0 && !R.includes(_.parent) && s.push(fe("zone_parent_conflict", `Zone "${_.id}" declares parent "${_.parent}" but is contained by "${R[0]}".`, { type: "zone", id: _.id })), _.parent && l.has(_.parent)) {
      const oe = n.find((T) => T.id === _.parent), P = (H = oe == null ? void 0 : oe.resolvedContains) == null ? void 0 : H.some((T) => T.type === "zone" && T.id === _.id);
      oe && !P && (oe.resolvedContains = [...oe.resolvedContains ?? [], { type: "zone", id: _.id }]);
    }
  }
  fa(n, h, s);
  for (const _ of e) {
    const R = m.get(_.id) ?? [];
    _.zone ? (_.resolvedZone = _.zone, l.has(_.zone) || a.push(fe("node_zone_unknown", `Node "${_.id}" declares unknown zone "${_.zone}".`, { type: "node", id: _.id })), R.length > 0 && !R.includes(_.zone) && a.push(fe("node_zone_conflict", `Node "${_.id}" declares zone "${_.zone}" but is contained by zone "${R[0]}".`, { type: "node", id: _.id }))) : R.length > 0 ? (_.resolvedZone = R[0], _.zone = R[0], R.length > 1 && a.push(fe("node_in_multiple_zones", `Node "${_.id}" is contained by multiple zones (${R.join(", ")}).`, { type: "node", id: _.id }))) : (C = _.placement) != null && C.zone && l.has(_.placement.zone) ? (_.resolvedZone = _.placement.zone, _.zone = _.placement.zone, _.inferred = [..._.inferred ?? [], "zone"]) : _.resolvedZone = "unknown";
  }
  for (const _ of r) {
    _.resolvedContains = [];
    for (const R of _.contains ?? []) {
      const oe = [
        p.has(R) ? "boundary" : void 0,
        l.has(R) ? "zone" : void 0,
        d.has(R) ? "node" : void 0
      ].filter((T) => T !== void 0);
      oe.length > 1 && a.push(fe("ambiguous_reference", `Boundary "${_.id}" contains ambiguous reference "${R}".`, { type: "boundary", id: _.id }));
      const P = oe[0];
      P && _.resolvedContains.push({ type: P, id: R });
    }
  }
  const g = new Map(o.map((_) => [_.id, _])), v = new Map(t.map((_) => [_.id, _])), E = /* @__PURE__ */ new Map();
  for (const _ of t) {
    const R = E.get(_.pairKey ?? `${_.from}->${_.to}`) ?? [];
    R.push(_), E.set(_.pairKey ?? `${_.from}->${_.to}`, R);
  }
  const O = (_, R) => {
    const oe = v.get(_);
    if (oe) return oe;
    const P = E.get(_);
    if (P && P.length === 1) return P[0];
    P && P.length > 1 && a.push(fe("data_flow_ambiguous", `Data object "${R}" references ambiguous flow "${_}".`, { type: "data", id: R }));
  };
  for (const _ of t)
    if (_.dataIds)
      for (const R of _.dataIds) {
        const oe = g.get(R);
        if (!oe) {
          a.push(fe("edge_unknown_data", `Edge "${_.id}" references unknown data object "${R}".`, { type: "edge", id: _.id }));
          continue;
        }
        const P = oe.flows ?? [];
        P.length > 0 && !P.some((le) => {
          var Se;
          return ((Se = O(le, oe.id)) == null ? void 0 : Se.id) === _.id || le === _.id;
        }) && a.push(fe("data_flow_mismatch", `Edge "${_.id}" declares data "${R}" but data object "${R}" does not list that flow.`, { type: "edge", id: _.id }));
        const T = new Set(P);
        T.add(_.id), oe.flows = [...T];
      }
  for (const _ of o) {
    const R = /* @__PURE__ */ new Set();
    for (const oe of _.flows ?? []) {
      const P = O(oe, _.id);
      if (!P) {
        R.add(oe);
        continue;
      }
      R.add(P.id);
      const T = new Set(P.dataIds ?? []);
      T.add(_.id), P.dataIds = [...T];
    }
    _.flows = [...R];
  }
}
function fa(e, t, n) {
  const r = new Set(e.map((s) => s.id)), o = /* @__PURE__ */ new Map();
  for (const s of e)
    s.parent && r.has(s.parent) && o.set(s.id, s.parent);
  for (const [s, d] of t)
    !o.has(s) && d.length === 1 && o.set(s, d[0]);
  const a = /* @__PURE__ */ new Set();
  for (const s of r) {
    const d = /* @__PURE__ */ new Map();
    let l = s;
    for (; l; ) {
      const p = d.get(l);
      if (p !== void 0) {
        const m = [...d.keys()].slice(p), h = [...m].sort().join(">");
        a.has(h) || (a.add(h), n.push(fe("zone_cycle", `Zone nesting contains a cycle: ${m.join(" -> ")} -> ${l}.`, { type: "zone", id: l })));
        break;
      }
      d.set(l, d.size), l = o.get(l);
    }
  }
}
function ha(e) {
  const t = e.split(/\r?\n/), n = t.findIndex((r) => r.trim() === "---");
  return n === -1 ? { graph: e, metadata: "" } : {
    graph: t.slice(0, n).join(`
`),
    metadata: t.slice(n + 1).join(`
`)
  };
}
function ga(e) {
  const t = [], n = /^([ \t]*)(`{3,}|~{3,})[ \t]*archmap[ \t]*$\r?\n([\s\S]*?)^\1\2[ \t]*$/gm;
  let r;
  for (; (r = n.exec(e)) !== null; )
    t.push(r[3]);
  return t;
}
const ma = /* @__PURE__ */ new Set(["token_issue", "token_validate"]), ya = /* @__PURE__ */ new Set(["request", "request_response", "token_validate"]), ba = /* @__PURE__ */ new Set(["monitoring", "logging", "telemetry_export", "metrics_export", "log_export", "trace_export"]), bo = /* @__PURE__ */ new Set([
  "screen",
  "page",
  "modal",
  "webview",
  "form",
  "external_page",
  "error_screen",
  "completion_screen"
]), xa = /* @__PURE__ */ new Set([
  "navigate",
  "submit",
  "back",
  "redirect",
  "deep_link",
  "open_modal",
  "close_modal",
  "switch_tab",
  "auth_check",
  "api_call",
  "success",
  "error",
  "auto"
]), va = /* @__PURE__ */ new Set(["external", "internet", "saas", "partner", "onprem"]), wa = /* @__PURE__ */ new Set([
  "provider",
  "cloud",
  "folder",
  "project",
  "account",
  "region",
  "zone",
  "network",
  "subnet",
  "cluster",
  "fleet",
  "namespace",
  "environment"
]);
function _a(e) {
  return e.mode === "screenflow" || e.profile === "screenflow";
}
function ka(e) {
  var r, o;
  const t = e.trim();
  if (t === "") return !1;
  const n = (o = (r = /^([a-z][a-z0-9+.-]*):/i.exec(t)) == null ? void 0 : r[1]) == null ? void 0 : o.toLowerCase();
  return n ? !(/* @__PURE__ */ new Set(["http", "https", "blob"])).has(n) : !1;
}
function Ma(e, t) {
  const n = new Map(e.map((o) => [o.id, o])), r = /* @__PURE__ */ new Map();
  for (const o of e) {
    const a = o.pairKey ?? `${o.from}->${o.to}`;
    r.set(a, [...r.get(a) ?? [], o]);
  }
  return (o) => {
    const a = n.get(o);
    if (a) return a.id;
    const s = r.get(o);
    if (s && s.length === 1) return s[0].id;
    if (s && s.length > 1)
      return t.push(fe("edge_pair_ambiguous", `Scenario step "${o}" matches ${s.length} edges; use an explicit edge id.`, { type: "view", id: o })), o;
  };
}
function Sa(e) {
  var E, O, H, C, _, R, oe, P, T, le, Se, $e;
  const { errors: t, warnings: n, suggestions: r, infos: o } = e, a = new Set(e.nodes.map((S) => S.id)), s = new Set(e.zones.map((S) => S.id)), d = new Set(e.boundaries.map((S) => S.id)), l = new Set(e.identities.map((S) => S.id)), p = new Set(e.edges.map((S) => S.id)), m = new Set(e.data.map((S) => S.id)), h = new Set(e.nodes.map((S) => S.principal).filter((S) => !!S)), g = /* @__PURE__ */ new Set([
    ...a,
    ...s,
    ...d,
    ...l
  ]);
  for (const S of e.edges)
    a.has(S.from) || t.push(fe("edge_unknown_source", `Edge "${S.id}" references unknown source node "${S.from}".`, { type: "edge", id: S.id })), a.has(S.to) || t.push(fe("edge_unknown_target", `Edge "${S.id}" references unknown target node "${S.to}".`, { type: "edge", id: S.id }));
  for (const S of e.nodes) {
    S.zone || S.layer || S.kind || S.provider || S.principal || S.tags && S.tags.length || n.push(fe("node_without_metadata", `Node "${S.id}" has no metadata.`, { type: "node", id: S.id })), S.kind && !oi.has(S.kind) && n.push(fe("unknown_node_kind", `Node "${S.id}" uses unknown kind "${S.kind}".`, { type: "node", id: S.id })), S.layer && !ri.has(S.layer) && n.push(fe("unknown_layer", `Node "${S.id}" uses unknown layer "${S.layer}".`, { type: "node", id: S.id }));
    for (const [Be, Ie] of Object.entries(S.placement ?? {}))
      wa.has(Be) || g.has(Ie) || r.push(fe("placement_ref_unknown", `Node "${S.id}" placement "${Be}" references unknown modeled object "${Ie}".`, { type: "node", id: S.id }));
    for (const Be of S.inferred ?? [])
      Be === "zone" && o.push(fe("inferred_zone", `Node "${S.id}" zone was inferred from placement.`, { type: "node", id: S.id }));
  }
  for (const S of e.zones)
    S.kind && !si.has(S.kind) && n.push(fe("unknown_zone_kind", `Zone "${S.id}" uses unknown kind "${S.kind}".`, { type: "zone", id: S.id }));
  for (const S of e.identities)
    S.kind && !ci.has(S.kind) && n.push(fe("unknown_identity_kind", `Identity "${S.id}" uses unknown kind "${S.kind}".`, { type: "identity", id: S.id }));
  const v = new Map(e.nodes.map((S) => [S.id, S.resolvedZone === "unknown" ? void 0 : S.resolvedZone ?? S.zone]));
  for (const S of e.edges) {
    S.flow && !ii.has(S.flow) && n.push(fe("unknown_flow", `Edge "${S.id}" uses unknown flow "${S.flow}".`, { type: "edge", id: S.id })), (E = S.auth) != null && E.token && (S.auth.issuer || n.push(fe("auth_token_without_issuer", `Edge "${S.id}" carries a token but declares no issuer.`, { type: "edge", id: S.id })), !S.auth.validatedBy && ya.has(S.flow ?? "request_response") && n.push(fe("auth_token_without_validator", `Edge "${S.id}" carries a token but declares no validatedBy.`, { type: "edge", id: S.id }))), ma.has(S.flow ?? "") && !((O = S.auth) != null && O.token) && n.push(fe("auth_flow_without_token", `Edge "${S.id}" has flow ${S.flow} but declares no auth token.`, { type: "edge", id: S.id })), S.flow === "token_issue" && !((H = S.auth) != null && H.issuer) && n.push(fe("auth_token_without_issuer", `Edge "${S.id}" issues a token but declares no issuer.`, { type: "edge", id: S.id })), S.flow === "token_validate" && !((C = S.auth) != null && C.validatedBy) && n.push(fe("auth_token_without_validator", `Edge "${S.id}" validates a token but declares no validatedBy.`, { type: "edge", id: S.id })), S.flow === "token_issue" && !((_ = S.auth) != null && _.recipient) && r.push(fe("auth_token_without_recipient", `Edge "${S.id}" issues a token but declares no recipient.`, { type: "edge", id: S.id })), (R = S.auth) != null && R.issuer && !a.has(S.auth.issuer) && n.push(fe("auth_unknown_issuer", `Edge "${S.id}" auth issuer references unknown node "${S.auth.issuer}".`, { type: "edge", id: S.id })), (oe = S.auth) != null && oe.validatedBy && !a.has(S.auth.validatedBy) && n.push(fe("auth_unknown_validator", `Edge "${S.id}" auth validator references unknown node "${S.auth.validatedBy}".`, { type: "edge", id: S.id })), (P = S.auth) != null && P.recipient && !a.has(S.auth.recipient) && n.push(fe("auth_unknown_recipient", `Edge "${S.id}" auth recipient references unknown node "${S.auth.recipient}".`, { type: "edge", id: S.id }));
    const he = v.get(S.from), Be = v.get(S.to), Ie = he !== void 0 && Be !== void 0 && he !== Be;
    Ie && S.boundaryCrossing === void 0 && n.push(fe("zone_crossing_without_boundary", `Edge "${S.id}" crosses zones (${he} -> ${Be}) but boundaryCrossing is missing.`, { type: "edge", id: S.id })), Ie && ((T = S.boundaryCrossing) != null && T.assertedFalse) && n.push(fe("zone_crossing_marked_false", `Edge "${S.id}" crosses zones (${he} -> ${Be}) but boundaryCrossing is false.`, { type: "edge", id: S.id })), S.flow === "data_access" && !S.principal && n.push(fe("data_access_without_principal", `Edge "${S.id}" has flow data_access but no principal.`, { type: "edge", id: S.id }));
    for (const B of S.inferred ?? []) {
      const D = B === "protocol" ? "inferred_protocol" : B === "flow" ? "inferred_flow" : B === "auth.token" ? "inferred_auth_token" : void 0;
      D && o.push(fe(D, `Edge "${S.id}" ${B} was inferred from its label.`, { type: "edge", id: S.id }));
    }
  }
  if (_a(e)) {
    const S = new Set(e.nodes.filter((D) => D.kind && bo.has(D.kind) || D.image).map((D) => D.id)), he = new Set(e.scenarios.map((D) => D.start).filter(Boolean)), Be = /* @__PURE__ */ new Map(), Ie = /* @__PURE__ */ new Map();
    for (const D of e.edges)
      Be.set(D.to, (Be.get(D.to) ?? 0) + 1), Ie.set(D.from, [...Ie.get(D.from) ?? [], D]);
    for (const D of e.nodes)
      D.image && ka(D.image) && t.push(fe("image_url_disallowed", `Node "${D.id}" image URL uses a disallowed protocol.`, { type: "node", id: D.id })), D.kind && bo.has(D.kind) && !D.image && r.push(fe("screen_node_without_image", `Screen node "${D.id}" has no image; Prototype View will render a fallback card.`, { type: "node", id: D.id })), S.has(D.id) && !he.has(D.id) && (Be.get(D.id) ?? 0) === 0 && r.push(fe("unreachable_screen", `Screen node "${D.id}" has no incoming transition and is not a scenario start.`, { type: "node", id: D.id }));
    for (const D of e.edges) {
      const W = S.has(D.from) || S.has(D.to) || D.flow !== void 0 && xa.has(D.flow);
      if (W && !D.trigger && r.push(fe("transition_without_trigger", `ScreenFlow edge "${D.id}" has no trigger.`, { type: "edge", id: D.id })), D.hotspot) {
        const w = e.nodes.find((X) => X.id === D.from), V = w == null ? void 0 : w.frame;
        (V == null ? void 0 : V.width) !== void 0 && V.height !== void 0 && (D.hotspot.x < 0 || D.hotspot.y < 0 || D.hotspot.width <= 0 || D.hotspot.height <= 0 || D.hotspot.x + D.hotspot.width > V.width || D.hotspot.y + D.hotspot.height > V.height) && n.push(fe("hotspot_out_of_bounds", `Edge "${D.id}" hotspot is outside source frame "${D.from}".`, { type: "edge", id: D.id }));
      }
      const Z = e.nodes.find((w) => w.id === D.to), k = Z ? e.zones.find((w) => w.id === (Z.resolvedZone === "unknown" ? void 0 : Z.resolvedZone ?? Z.zone)) : void 0, A = (Z == null ? void 0 : Z.kind) === "external_page" || (Z == null ? void 0 : Z.kind) === "webview" || (k == null ? void 0 : k.kind) !== void 0 && va.has(k.kind);
      W && A && D.boundaryCrossing === void 0 && n.push(fe("external_transition_without_boundary", `External transition "${D.id}" has no boundaryCrossing declaration.`, { type: "edge", id: D.id }));
    }
    const B = Ma(e.edges, t);
    for (const D of e.scenarios) {
      a.has(D.start) || t.push(fe("scenario_unknown_start", `Scenario "${D.id}" starts at unknown node "${D.start}".`, { type: "view", id: D.id }));
      for (const W of D.steps)
        B(W) || t.push(fe("scenario_unknown_step", `Scenario "${D.id}" references unknown transition "${W}".`, { type: "view", id: D.id }));
    }
    if (e.scenarios.length === 0)
      for (const [D, W] of Ie)
        S.has(D) && W.length > 1 && r.push(fe("ambiguous_transition", `Screen "${D}" has ${W.length} outgoing transitions and no scenario defines Next order.`, { type: "node", id: D }));
  }
  {
    const S = ((le = e.timeline) == null ? void 0 : le.phases) ?? [], he = Zn(e.timeline), Be = [
      ...e.nodes.map((Ie) => ({ kind: "node", id: Ie.id, lifecycle: Ie.lifecycle })),
      ...e.edges.map((Ie) => ({ kind: "edge", id: Ie.id, lifecycle: Ie.lifecycle })),
      ...e.zones.map((Ie) => ({ kind: "zone", id: Ie.id, lifecycle: Ie.lifecycle }))
    ];
    if (S.length === 0)
      for (const Ie of Be)
        Ie.lifecycle && n.push(fe("lifecycle_without_timeline", `${Ie.kind} "${Ie.id}" declares a lifecycle but the document has no timeline; it is ignored.`, { type: Ie.kind, id: Ie.id }));
    else {
      for (const B of Be) {
        const D = B.lifecycle;
        if (!D) continue;
        const W = { type: B.kind, id: B.id };
        for (const w of ["added", "removed"]) {
          const V = D[w];
          V !== void 0 && !he.has(V) && t.push(fe("lifecycle_unknown_phase", `${B.kind} "${B.id}" lifecycle.${w} references unknown phase "${V}".`, W));
        }
        const Z = D.added !== void 0 ? he.get(D.added) : 0, k = D.removed !== void 0 ? he.get(D.removed) : void 0;
        Z !== void 0 && k !== void 0 && k <= Z && t.push(fe("lifecycle_removed_before_added", `${B.kind} "${B.id}" is removed at "${D.removed}" before (or when) it is added; it never exists.`, W));
        const A = wt(D, he);
        for (const [w, V] of Object.entries(D.states ?? {})) {
          const X = he.get(w);
          if (X === void 0) {
            t.push(fe("lifecycle_unknown_phase", `${B.kind} "${B.id}" lifecycle.states references unknown phase "${w}".`, W));
            continue;
          }
          di.has(V) || n.push(fe("unknown_lifecycle_state", `${B.kind} "${B.id}" uses unknown lifecycle state "${V}" at phase "${w}".`, W)), gn(A, X) || r.push(fe("lifecycle_state_while_absent", `${B.kind} "${B.id}" declares state "${V}" at phase "${w}" where it does not exist.`, W));
        }
      }
      const Ie = new Map(e.nodes.map((B) => [B.id, B.lifecycle]));
      for (const B of e.edges) {
        if (!B.lifecycle || !a.has(B.from) || !a.has(B.to)) continue;
        const D = wt(B.lifecycle, he), W = Hn(
          wt(Ie.get(B.from), he),
          wt(Ie.get(B.to), he)
        ), Z = B.lifecycle.added !== void 0 && D.addedIndex < W.addedIndex, k = B.lifecycle.removed !== void 0 && D.removedIndex > W.removedIndex;
        (Z || k) && n.push(fe("lifecycle_edge_endpoint_absent", `Edge "${B.id}" is declared present while an endpoint is absent; its presence is clamped to the endpoints.`, { type: "edge", id: B.id }));
      }
      for (const B of e.zones) {
        if (!B.lifecycle) continue;
        const D = wt(B.lifecycle, he), W = [];
        for (const Z of B.resolvedContains ?? []) {
          if (Z.type !== "node") continue;
          const k = wt(Ie.get(Z.id), he);
          (k.addedIndex < D.addedIndex || k.removedIndex > D.removedIndex) && W.push(Z.id);
        }
        W.length > 0 && n.push(fe("lifecycle_zone_member_present", `Zone "${B.id}" is absent at phases where contained node(s) ${W.join(", ")} are present.`, { type: "zone", id: B.id }));
      }
    }
  }
  for (const S of e.permissions) {
    S.principal && !l.has(S.principal) && !h.has(S.principal) && n.push(fe("permission_unknown_principal", `Permission "${S.id}" references unknown principal "${S.principal}".`, { type: "permission", id: S.id }));
    const he = typeof S.resource == "string" ? { type: "node", id: S.resource } : S.resource, Be = he.type === "node" ? a.has(he.id) : he.type === "zone" ? s.has(he.id) : he.type === "boundary" ? d.has(he.id) : he.type === "data" ? m.has(he.id) : !1;
    he.id && !Be && n.push(fe("permission_unknown_resource", `Permission "${S.id}" references unknown resource "${he.type}:${he.id}".`, { type: "permission", id: S.id }));
  }
  for (const S of e.data) {
    S.classification ? li.has(S.classification) || n.push(fe("unknown_classification", `Data object "${S.id}" uses unknown classification "${S.classification}".`, { type: "data", id: S.id })) : r.push(fe("data_without_classification", `Data object "${S.id}" has no classification.`, { type: "data", id: S.id })), (((Se = S.flows) == null ? void 0 : Se.length) ?? 0) > 0 && S.storage !== "transient" && S.storedIn === void 0 && r.push(fe("dataflow_missing_storage", `Data object "${S.id}" has flows but no storage declaration.`, { type: "data", id: S.id }));
    for (const he of S.flows ?? [])
      p.has(he) || n.push(fe("data_unknown_flow", `Data object "${S.id}" references unknown flow "${he}".`, { type: "data", id: S.id }));
    for (const he of S.storedIn ?? [])
      a.has(he) || n.push(fe("data_unknown_node", `Data object "${S.id}" references unknown node "${he}".`, { type: "data", id: S.id }));
    for (const he of S.processedBy ?? [])
      a.has(he) || n.push(fe("data_unknown_node", `Data object "${S.id}" references unknown processing node "${he}".`, { type: "data", id: S.id }));
  }
  for (const S of e.zones)
    for (const he of S.contains ?? [])
      if (!a.has(he) && !s.has(he)) {
        const Be = /zone|vpc|subnet|network|project|account|env|region|cluster|boundary/i.test(he);
        n.push(fe(
          Be ? "zone_unknown_child_zone" : "zone_unknown_node",
          Be ? `Zone "${S.id}" contains unknown child zone "${he}".` : `Zone "${S.id}" contains unknown node "${he}".`,
          { type: "zone", id: S.id }
        ));
      }
  for (const S of e.boundaries) {
    S.kind && !ai.has(S.kind) && n.push(fe("unknown_boundary_kind", `Boundary "${S.id}" uses unknown kind "${S.kind}".`, { type: "boundary", id: S.id })), S.zone && !s.has(S.zone) && n.push(fe("boundary_unknown_related_zone", `Boundary "${S.id}" references unknown related zone "${S.zone}".`, { type: "boundary", id: S.id }));
    for (const he of S.contains ?? [])
      if (!d.has(he) && !s.has(he) && !a.has(he)) {
        const Be = /boundary/i.test(he) ? "boundary_unknown_boundary" : /zone|vpc|subnet|network|project|account|env|region|cluster/i.test(he) ? "boundary_unknown_zone" : "boundary_unknown_node", Ie = Be === "boundary_unknown_boundary" ? "boundary" : Be === "boundary_unknown_zone" ? "zone" : "node";
        n.push(fe(Be, `Boundary "${S.id}" contains unknown ${Ie} "${he}".`, { type: "boundary", id: S.id }));
      }
  }
  Aa(e, n);
  for (const S of e.edges)
    S.flow && ba.has(S.flow) && ((($e = S.dataIds) == null ? void 0 : $e.length) ?? 0) === 0 && r.push(fe("telemetry_without_data_classification", `Telemetry-like edge "${S.id}" has no data classification context.`, { type: "edge", id: S.id }));
  return zt(e), e;
}
function Aa(e, t) {
  var a;
  const n = /* @__PURE__ */ new Map(), r = new Set(e.boundaries.map((s) => s.id));
  for (const s of e.boundaries)
    for (const d of s.resolvedContains ?? []) {
      if (d.type !== "boundary" || !r.has(d.id)) continue;
      const l = n.get(d.id) ?? [];
      l.push(s.id), n.set(d.id, l);
    }
  const o = /* @__PURE__ */ new Set();
  for (const s of r) {
    const d = /* @__PURE__ */ new Map();
    let l = s;
    for (; l; ) {
      const p = d.get(l);
      if (p !== void 0) {
        const m = [...d.keys()].slice(p), h = [...m].sort().join(">");
        o.has(h) || (o.add(h), t.push(fe("boundary_cycle", `Boundary nesting contains a cycle: ${m.join(" -> ")} -> ${l}.`, { type: "boundary", id: l }, "error")));
        break;
      }
      d.set(l, d.size), l = (a = n.get(l)) == null ? void 0 : a[0];
    }
  }
}
function mn(e) {
  const { graph: t, metadata: n } = ha(e), r = Gi(t), o = pa(r, n);
  return o.source = { graph: t, metadata: n === "" ? void 0 : n }, Sa(o);
}
function Lt(e) {
  return Object.fromEntries(e.map((t) => [t.id, t]));
}
function Ql(e) {
  const t = e.diagnostics.length > 0 ? e.diagnostics : [...e.errors, ...e.warnings];
  return {
    version: e.version,
    title: e.title,
    description: e.description,
    mode: e.mode,
    profile: e.profile,
    source: e.source,
    graph: {
      direction: e.direction,
      subgraphs: e.graph.subgraphs
    },
    nodes: Lt(e.nodes),
    edges: Lt(e.edges),
    zones: Lt(e.zones),
    boundaries: Lt(e.boundaries),
    identities: Lt(e.identities),
    permissions: Lt(e.permissions),
    data: Lt(e.data),
    scenarios: Lt(e.scenarios),
    timeline: e.timeline,
    layout: e.layout,
    view: e.view,
    diagnostics: t,
    errors: e.errors,
    warnings: e.warnings,
    suggestions: e.suggestions,
    infos: e.infos.length > 0 ? e.infos : t.filter((n) => n.level === "info" || n.severity === "info")
  };
}
const Qt = /* @__PURE__ */ new Map();
function Jl(e, t) {
  Qt.set(e, t);
}
function ed(e) {
  return Qt.get(e);
}
function td() {
  return [...Qt.keys()];
}
function nd() {
  Qt.clear();
}
function xo(e, t) {
  const n = [];
  e && t && n.push(`${e}/${t}`), e && n.push(e), t && n.push(t);
  for (const r of n) {
    const o = Qt.get(r);
    if (o) return { key: r, icon: o };
  }
}
function Pt(e) {
  var n;
  const t = /* @__PURE__ */ new Map();
  for (const r of e.nodes) {
    const o = ((n = r.abstraction) == null ? void 0 : n.memberIconRefs) ?? [];
    if (o.length > 0) {
      const s = o.map((d) => xo(d.provider, d.kind)).filter((d) => !!d);
      if (s.length > 0) {
        t.set(r.id, s);
        continue;
      }
    }
    const a = xo(r.provider, r.kind);
    a && t.set(r.id, a);
  }
  return t;
}
function Qn(e) {
  return "archmap-icon-" + e.replace(/[^a-zA-Z0-9_-]/g, "-");
}
function We(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function Wn(e, t) {
  return t ? ` role="button" tabindex="0" data-archmap-popup-title="${We(e)}" data-archmap-popup-detail="${We(t)}"` : "";
}
function vo(e, t = "archmap-node-label", n = 0) {
  const r = e.x + e.w / 2, o = e.y + e.h / 2 + n;
  return `<text class="${t}" x="${r.toFixed(1)}" y="${o.toFixed(1)}" text-anchor="middle" dominant-baseline="central">${We(e.label)}</text>`;
}
const Ht = 32, jn = 14, yn = 6.5;
function Ea(e, t = "archmap-node-label") {
  const n = Math.max(yn, e.label.length * yn), r = Ht + jn + n, a = e.x + Math.max(10, (e.w - r) / 2) + Ht + jn, s = e.y + e.h / 2;
  return `<text class="${t}" x="${a.toFixed(1)}" y="${s.toFixed(1)}" text-anchor="start" dominant-baseline="central">${We(e.label)}</text>`;
}
function Ca(e, t) {
  const n = Math.max(yn, e.label.length * yn), r = Ht + jn + n, o = e.x + Math.max(10, (e.w - r) / 2), a = e.y + e.h / 2 - Ht / 2;
  return `<use class="archmap-node-icon" href="#${Qn(t)}" x="${o.toFixed(1)}" y="${a.toFixed(1)}" width="${Ht}" height="${Ht}" />`;
}
function Ia(e, t) {
  const n = t.slice(0, 24);
  if (n.length === 0) return "";
  const r = 31, o = 7, a = Math.min(6, n.length), s = Math.ceil(n.length / a), d = a * r + (a - 1) * o, l = e.x + Math.max(8, (e.w - d) / 2), p = e.y + 8, m = t.map((v) => v.key).join(", "), h = n.map((v, E) => {
    const O = E % a, H = Math.floor(E / a), C = l + O * (r + o), _ = p + H * (r + o);
    return `<use class="archmap-node-icon archmap-abstraction-icon" href="#${Qn(v.key)}" x="${C.toFixed(1)}" y="${_.toFixed(1)}" width="${r}" height="${r}" />`;
  }).join(""), g = t.length > n.length ? `<text class="archmap-abstraction-icon-more" x="${(l + d + 7).toFixed(1)}" y="${(p + s * (r + o) - o - 3).toFixed(1)}">+${t.length - n.length}</text>` : "";
  return `<g class="archmap-abstraction-icons"><title>${We(m)}</title>${h}${g}</g>`;
}
function La(e, t = "", n, r) {
  const o = e.abstraction ? " archmap-node-abstraction" : "", a = `archmap-node archmap-shape-${e.shape}${o}${t ? " " + t : ""}`, { x: s, y: d, w: l, h: p } = e;
  let m;
  switch (e.shape) {
    case "database": {
      const _ = Math.min(10, p / 6);
      m = `<path class="archmap-node-shape" d="M ${s} ${d + _} A ${l / 2} ${_} 0 0 0 ${s + l} ${d + _} L ${s + l} ${d + p - _} A ${l / 2} ${_} 0 0 1 ${s} ${d + p - _} Z" /><ellipse class="archmap-node-shape-top-fill" cx="${s + l / 2}" cy="${d + _}" rx="${l / 2}" ry="${_}" /><path class="archmap-node-shape-top" d="M ${s} ${d + _} A ${l / 2} ${_} 0 0 1 ${s + l} ${d + _}" fill="none" />`;
      break;
    }
    case "circle":
      m = `<ellipse class="archmap-node-shape" cx="${s + l / 2}" cy="${d + p / 2}" rx="${l / 2}" ry="${p / 2}" />`;
      break;
    case "diamond": {
      const _ = s + l / 2, R = d + p / 2;
      m = `<polygon class="archmap-node-shape" points="${_},${d} ${s + l},${R} ${_},${d + p} ${s},${R}" />`;
      break;
    }
    case "rectangle":
    default:
      m = `<rect class="archmap-node-shape" x="${s}" y="${d}" width="${l}" height="${p}" rx="7" ry="7" />`;
      break;
  }
  const h = Array.isArray(n) ? n : [], g = typeof n == "string" ? n : Array.isArray(n) || n == null ? void 0 : n.key, v = h.length > 0 ? Ia(e, h) : g ? Ca(e, g) : "", E = h.length > 0 ? Math.min(42, Math.max(14, Math.ceil(h.length / 6) * 15)) : 0, O = r ? ` style="${We(r)}"` : "", H = e.abstraction ? ` data-abstraction-target="${We(e.abstraction.target)}" data-abstraction-id="${We(e.abstraction.id)}" data-abstraction-key="${We(`${e.abstraction.target}:${e.abstraction.id}`)}"` : "", C = h.length > 0 ? vo(e, "archmap-node-label", E) : g ? Ea(e) : vo(e, "archmap-node-label");
  return `<g class="${a}" data-id="${We(e.id)}"${H}${O} data-x="${s.toFixed(1)}" data-y="${d.toFixed(1)}" data-w="${l.toFixed(1)}" data-h="${p.toFixed(1)}">${m}${v}${C}</g>`;
}
function Er(e, t = "archmap-arrow") {
  return `<path class="archmap-edge-path" d="${e}" marker-end="url(#${t})" fill="none" />`;
}
function Cr(e) {
  return `<circle class="archmap-edge-startpoint" cx="${e.x.toFixed(1)}" cy="${e.y.toFixed(1)}" r="3" />`;
}
function wo(e, t) {
  const n = [];
  for (let r = 0; r < t.length - 1; r++) {
    const { x: o, y: a } = t[r], { x: s, y: d } = t[r + 1], l = Math.abs(s - o), p = Math.abs(d - a);
    if (l < 0.5 && p < 0.5) continue;
    const m = p < 0.5 ? "h" : l < 0.5 ? "v" : "diag";
    n.push({ edgeId: e, index: r, count: t.length - 1, x0: o, y0: a, x1: s, y1: d, orient: m });
  }
  return n;
}
function $a(e) {
  const t = [];
  for (const n of e) {
    const r = t[t.length - 1];
    if (!(r && Math.abs(r.x - n.x) < 0.5 && Math.abs(r.y - n.y) < 0.5)) {
      if (t.length >= 2) {
        const o = t[t.length - 2];
        if (Math.abs(o.x - r.x) < 0.5 && Math.abs(r.x - n.x) < 0.5 || Math.abs(o.y - r.y) < 0.5 && Math.abs(r.y - n.y) < 0.5) {
          t[t.length - 1] = n;
          continue;
        }
      }
      t.push(n);
    }
  }
  return t;
}
function za(e) {
  if (e.length <= 1) return e;
  const t = [e[0]];
  for (let n = 1; n < e.length; n++) {
    const r = t[t.length - 1], o = e[n];
    Math.abs(r.x - o.x) >= 0.5 && Math.abs(r.y - o.y) >= 0.5 && t.push({ x: r.x, y: o.y }), t.push(o);
  }
  return t;
}
const Ir = 12;
function Pa(e, t = Ir) {
  const n = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new Map();
  for (const o of e) {
    if (o.orient === "diag" || o.count <= 2) continue;
    const a = o.orient === "h" ? o.y0 : o.x0, s = `${o.orient}|${Math.round(a * 2) / 2}`;
    (r.get(s) ?? (r.set(s, []), r.get(s))).push(o);
  }
  for (const o of r.values()) {
    if (o.length <= 1) continue;
    const a = [...o].sort((l, p) => {
      const m = l.orient === "h" ? Math.min(l.x0, l.x1) : Math.min(l.y0, l.y1), h = p.orient === "h" ? Math.min(p.x0, p.x1) : Math.min(p.y0, p.y1), g = l.orient === "h" ? Math.max(l.x0, l.x1) : Math.max(l.y0, l.y1), v = p.orient === "h" ? Math.max(p.x0, p.x1) : Math.max(p.y0, p.y1);
      return m - h || g - v || l.edgeId.localeCompare(p.edgeId);
    }), s = [], d = /* @__PURE__ */ new WeakMap();
    for (const l of a) {
      const p = l.orient === "h" ? Math.min(l.x0, l.x1) : Math.min(l.y0, l.y1), m = l.orient === "h" ? Math.max(l.x0, l.x1) : Math.max(l.y0, l.y1);
      let h = s.findIndex((g) => g <= p + 4);
      h === -1 ? (h = s.length, s.push(m)) : s[h] = m, d.set(l, h);
    }
    if (!(s.length <= 1))
      for (const l of o) {
        const p = d.get(l) ?? 0;
        n.set(l, (p - (s.length - 1) / 2) * t);
      }
  }
  return n;
}
function Ta(e) {
  return Math.abs(e.x1 - e.x0) + Math.abs(e.y1 - e.y0);
}
function Tn(e, t, n) {
  const r = Math.max(Ta(e), 1), o = Math.min(Math.max(n / r, 0), 1);
  return t ? { x: e.x0 + (e.x1 - e.x0) * o, y: e.y0 + (e.y1 - e.y0) * o } : { x: e.x1 + (e.x0 - e.x1) * o, y: e.y1 + (e.y0 - e.y1) * o };
}
function Gn(e, t, n) {
  return e.orient === "h" ? { x: t.x, y: t.y + n } : e.orient === "v" ? { x: t.x + n, y: t.y } : t;
}
function Ba(e, t, n, r) {
  const o = Gn(e, { x: e.x1, y: e.y1 }, n), a = Gn(t, { x: t.x0, y: t.y0 }, r);
  return e.orient === "h" && t.orient === "v" ? { x: a.x, y: o.y } : e.orient === "v" && t.orient === "h" ? { x: o.x, y: a.y } : a;
}
function Oa(e, t, n) {
  if (t.length === 0) return e;
  const r = Math.max(18, Ir * 2), o = [e[0]], a = t[0], s = n.get(a) ?? 0;
  o.push(s === 0 ? { x: a.x0, y: a.y0 } : Tn(a, !0, r));
  for (let d = 0; d < t.length; d++) {
    const l = t[d], p = n.get(l) ?? 0;
    if (d < t.length - 1) {
      const m = t[d + 1];
      o.push(Ba(l, m, p, n.get(m) ?? 0));
    } else
      o.push(p === 0 ? { x: l.x1, y: l.y1 } : Gn(l, Tn(l, !1, r), p)), p !== 0 && o.push(Tn(l, !1, r));
  }
  return o.push(e[e.length - 1]), $a(za(o));
}
function Na(e, t = 7) {
  return new Map([...Lr(e, t).entries()].map(([n, r]) => [n, r.d]));
}
function Lr(e, t = 7) {
  const n = new Map(e.map((p) => [p.id, wo(p.id, p.points)])), r = [...n.values()].flat(), o = Pa(r), a = new Map(e.map((p) => [p.id, Oa(p.points, n.get(p.id) ?? [], o)])), s = new Map(e.map((p) => [p.id, wo(p.id, a.get(p.id) ?? p.points)])), d = [...s.values()].flat().filter((p) => p.orient === "v"), l = /* @__PURE__ */ new Map();
  for (const p of e) {
    if (p.points.length === 0) {
      l.set(p.id, { d: "", points: [] });
      continue;
    }
    const m = a.get(p.id) ?? p.points, h = s.get(p.id) ?? [];
    let g = m[0], v = `M ${g.x.toFixed(1)} ${g.y.toFixed(1)}`;
    const E = (H) => {
      Math.abs(g.x - H.x) < 0.5 && Math.abs(g.y - H.y) < 0.5 || (v += ` L ${H.x.toFixed(1)} ${H.y.toFixed(1)}`, g = H);
    }, O = (H) => {
      if (Math.abs(g.x - H.x) < 0.5 || Math.abs(g.y - H.y) < 0.5) {
        E(H);
        return;
      }
      E({ x: g.x, y: H.y }), E(H);
    };
    for (const H of h) {
      const C = { x: H.x0, y: H.y0 }, _ = { x: H.x1, y: H.y1 };
      if (O(C), H.orient !== "h") {
        E(_);
        continue;
      }
      const R = C.y, oe = Math.min(C.x, _.x), P = Math.max(C.x, _.x), T = Math.sign(_.x - C.x) || 1, le = 16, Se = d.filter(($e) => $e.edgeId !== H.edgeId).filter(($e) => $e.x0 > oe + t && $e.x0 < P - t).filter(($e) => $e.x0 > oe + le && $e.x0 < P - le).filter(($e) => R > Math.min($e.y0, $e.y1) + 1 && R < Math.max($e.y0, $e.y1) - 1).map(($e) => $e.x0).sort(($e, S) => ($e - S) * T);
      for (const $e of Se)
        E({ x: $e - T * t, y: R }), v += ` M ${($e + T * t).toFixed(1)} ${R.toFixed(1)}`, g = { x: $e + T * t, y: R };
      E(_);
    }
    l.set(p.id, { d: v, points: m });
  }
  return l;
}
function Da(e, t) {
  const n = e.x + e.w / 2, r = e.y + e.h + 12, [o, ...a] = t.split(`
`), s = a.join(`
`);
  if (t.startsWith("auth:")) {
    const l = o.slice(5), p = Math.max(54, l.length * 7 + 30), m = 20, h = n - p / 2, g = r - 14, v = h + 13, E = h + 27;
    return `<g class="archmap-badge archmap-auth-badge${s ? " archmap-popup-trigger" : ""}"${Wn(l, s)}><rect x="${h.toFixed(1)}" y="${g.toFixed(1)}" width="${p.toFixed(1)}" height="${m}" rx="10" /><path class="archmap-auth-badge-icon-stroke" d="M ${(v - 5).toFixed(1)} ${(g + 11).toFixed(1)} v -3 a 5 5 0 0 1 10 0 v 3" /><rect class="archmap-auth-badge-icon-fill" x="${(v - 5).toFixed(1)}" y="${(g + 11).toFixed(1)}" width="10" height="8" rx="2" /><text x="${E.toFixed(1)}" y="${(g + m / 2 + 0.5).toFixed(1)}" dominant-baseline="central">${We(l)}</text></g>`;
  }
  const d = o.match(/^(data|permission|boundary):(.+)$/) ?? o.match(/^(validation):(error|warning|suggestion|info):(.+)$/);
  if (d) {
    const l = d[1], p = l === "validation" ? d[2] : void 0, m = l === "validation" ? d[3] : d[2], h = Math.max(64, m.length * 6.5 + 18), g = 18, v = n - h / 2, E = r - 14;
    return `<g class="archmap-badge archmap-${l}-badge${p ? ` archmap-validation-level-${p}` : ""}${s ? " archmap-popup-trigger" : ""}"${Wn(m, s)}><rect x="${v.toFixed(1)}" y="${E.toFixed(1)}" width="${h.toFixed(1)}" height="${g}" rx="9" /><text x="${n.toFixed(1)}" y="${(E + g / 2 + 0.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central">${We(m)}</text></g>`;
  }
  return `<text class="archmap-badge" x="${n.toFixed(1)}" y="${r.toFixed(1)}" text-anchor="middle">${We(o)}</text>`;
}
const $r = 26, Ra = 14, Vn = 20;
function zr(e) {
  return Math.max(62, $r + e.length * 6.8 + Ra);
}
function Fa(e, t, n) {
  return e === "auth-summary" ? `<path class="archmap-edge-badge-icon-stroke" d="M ${t} ${n + 1} v -3 a 4 4 0 0 1 8 0 v 3" /><rect class="archmap-edge-badge-icon-fill" x="${t}" y="${n + 1}" width="8" height="7" rx="1.5" />` : e === "data-summary" ? `<path class="archmap-edge-badge-icon-stroke" d="M ${t} ${n - 4} a 5 2.4 0 1 0 10 0 v 8 a 5 2.4 0 1 1 -10 0 z M ${t} ${n} a 5 2.4 0 1 0 10 0" />` : e === "boundary-summary" ? `<path class="archmap-edge-badge-icon-stroke" d="M ${t - 1} ${n - 5} h 11 v 11 h -11 z M ${t + 2} ${n - 7} v 15 M ${t + 7} ${n - 7} v 15" />` : e === "permission-summary" ? `<path class="archmap-edge-badge-icon-stroke" d="M ${t} ${n} a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0 M ${t + 6} ${n} h 6 M ${t + 10} ${n} v 3" />` : `<path class="archmap-edge-badge-icon-stroke" d="M ${t + 5} ${n - 6} l 6 11 h -12 z M ${t + 5} ${n - 2} v 3 M ${t + 5} ${n + 4} v 1" />`;
}
function Ha(e) {
  const t = e.map((n) => zr(n.label));
  return { w: t.reduce((n, r) => n + r, 0) + 5 * Math.max(0, t.length - 1), h: Vn };
}
function Wa(e, t) {
  if (e.length === 0) return "";
  const n = e.map((d) => zr(d.label)), r = 5, o = n.reduce((d, l) => d + l, 0) + r * (n.length - 1);
  let a = t.x - o / 2;
  const s = t.y;
  return '<g class="archmap-edge-badges">' + e.map((d, l) => {
    const p = n[l], m = `<rect x="${a.toFixed(1)}" y="${s.toFixed(1)}" width="${p.toFixed(1)}" height="${Vn}" rx="10" />`, h = Fa(d.kind, a + 10, s + 8), g = `<text x="${(a + $r).toFixed(1)}" y="${(s + Vn / 2 + 0.5).toFixed(1)}" dominant-baseline="central">${We(d.label)}</text>`;
    a += p + r;
    const v = d.kind === "auth-summary" ? " archmap-auth-edge-badge" : ` archmap-${d.kind.replace("-summary", "")}-edge-badge`, E = d.kind === "validation-summary" && d.level ? ` archmap-validation-level-${d.level}` : "", O = d.title ? " archmap-popup-trigger" : "";
    return `<g class="archmap-edge-badge${v} archmap-${d.kind}${E}${O}"${Wn(d.label, d.title)}>${m}${h}${g}</g>`;
  }).join("") + "</g>";
}
function Pr(e, t) {
  const n = e.length * 6.5 + 8;
  return `<g class="archmap-edge-label"><rect class="archmap-edge-label-bg" x="${(t.x - n / 2).toFixed(1)}" y="${(t.y - 9).toFixed(1)}" width="${n.toFixed(1)}" height="18" rx="3" /><text x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central">${We(e)}</text></g>`;
}
const ja = '<marker id="archmap-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" class="archmap-arrowhead" /></marker>', Ga = '<marker id="archmap-arrow-emph" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" class="archmap-arrowhead-emph" /></marker>', Va = ja + Ga, qa = `
.archmap-zone-box { fill: var(--archmap-zone-fill, rgba(226,238,250,0.62)); stroke: var(--archmap-zone-stroke, #8aa8cc); stroke-width: 1.2; }
.archmap-zone-depth-1 .archmap-zone-box { fill: var(--archmap-zone-fill-depth-1, rgba(249,240,218,0.55)); stroke: var(--archmap-zone-stroke-depth-1, #c7b474); }
.archmap-zone-depth-2 .archmap-zone-box { fill: var(--archmap-zone-fill-depth-2, rgba(235,229,248,0.5)); stroke: var(--archmap-zone-stroke-depth-2, #a799cc); }
.archmap-zone-depth-3 .archmap-zone-box { fill: var(--archmap-zone-fill-depth-3, rgba(226,246,236,0.48)); stroke: var(--archmap-zone-stroke-depth-3, #8fbf9c); }
.archmap-zone-label { fill: var(--archmap-zone-label, #687486); font: 700 13px var(--archmap-font, system-ui, sans-serif); }
.archmap-zone { cursor: pointer; }
.archmap-subgraph-box { fill: var(--archmap-subgraph-fill, rgba(100,116,139,0.11)); stroke: none; }
.archmap-subgraph-depth-1 .archmap-subgraph-box { fill: var(--archmap-subgraph-fill-depth-1, rgba(148,163,184,0.11)); }
.archmap-subgraph-depth-2 .archmap-subgraph-box { fill: var(--archmap-subgraph-fill-depth-2, rgba(71,85,105,0.08)); }
.archmap-subgraph-label { fill: var(--archmap-subgraph-label, #64748b); font: 700 13px var(--archmap-font, system-ui, sans-serif); }
.archmap-subgraph { cursor: pointer; }
.archmap-layer-box { fill: var(--archmap-layer-fill, rgba(236,241,248,0.72)); stroke: var(--archmap-layer-stroke, #b8c5d6); stroke-width: 1.1; }
.archmap-layer-depth-1 .archmap-layer-box { fill: var(--archmap-layer-fill-depth-1, rgba(247,239,222,0.68)); }
.archmap-layer-depth-2 .archmap-layer-box { fill: var(--archmap-layer-fill-depth-2, rgba(232,243,232,0.66)); }
.archmap-layer-depth-3 .archmap-layer-box { fill: var(--archmap-layer-fill-depth-3, rgba(239,233,248,0.66)); }
.archmap-layer-depth-4 .archmap-layer-box { fill: var(--archmap-layer-fill-depth-4, rgba(248,235,235,0.62)); }
.archmap-layer-label { fill: var(--archmap-layer-label, #5f6d7b); font: 700 13px var(--archmap-font, system-ui, sans-serif); }
.archmap-node-shape { fill: var(--archmap-node-fill, #ffffff); stroke: var(--archmap-node-stroke, #3a4a63); stroke-width: 1.5; }
.archmap-node-shape-top-fill { fill: var(--archmap-node-fill, #ffffff); stroke: none; }
.archmap-node-shape-top { stroke: var(--archmap-node-stroke, #3a4a63); stroke-width: 1.5; }
.archmap-node-label { fill: var(--archmap-node-label, #1c2733); font: 500 13px var(--archmap-font, system-ui, sans-serif); }
.archmap-node-abstraction, .archmap-zone[data-id], .archmap-subgraph[data-id] { cursor: pointer; }
.archmap-node-abstraction .archmap-node-shape, .archmap-node-abstraction .archmap-node-shape-top { stroke-width: 3.2; }
.archmap-node-abstraction .archmap-node-label { font-weight: 700; }
.archmap-node-abstraction:hover .archmap-node-shape, .archmap-node-abstraction:hover .archmap-node-shape-top { filter: drop-shadow(0 3px 7px rgba(37,99,235,0.22)); stroke-width: 4; }
.archmap-node-abstraction:hover .archmap-node-label { text-decoration: underline; }
.archmap-zone[data-id]:hover .archmap-zone-box, .archmap-subgraph[data-id]:hover .archmap-subgraph-box { filter: drop-shadow(0 3px 7px rgba(37,99,235,0.18)); stroke-width: 2.6; }
.archmap-zone[data-id]:hover .archmap-zone-label, .archmap-subgraph[data-id]:hover .archmap-subgraph-label { text-decoration: underline; }
.archmap-abstraction-locked .archmap-node-abstraction, .archmap-abstraction-locked .archmap-zone[data-id], .archmap-abstraction-locked .archmap-subgraph[data-id] { cursor: grab; }
.archmap-abstraction-locked .archmap-node-abstraction:hover .archmap-node-shape, .archmap-abstraction-locked .archmap-node-abstraction:hover .archmap-node-shape-top, .archmap-abstraction-locked .archmap-zone[data-id]:hover .archmap-zone-box, .archmap-abstraction-locked .archmap-subgraph[data-id]:hover .archmap-subgraph-box { filter: none; }
.archmap-abstraction-locked .archmap-node-abstraction:hover .archmap-node-label, .archmap-abstraction-locked .archmap-zone[data-id]:hover .archmap-zone-label, .archmap-abstraction-locked .archmap-subgraph[data-id]:hover .archmap-subgraph-label { text-decoration: none; }
.archmap-abstraction-icon { opacity: 0.95; }
.archmap-abstraction-icon-more { fill: var(--archmap-node-label, #1c2733); font: 700 10px var(--archmap-font, system-ui, sans-serif); }
.archmap-edge-path { stroke: var(--archmap-edge-stroke, #5b6b86); stroke-width: 1.5; stroke-linejoin: round; stroke-linecap: round; }
.archmap-edge-startpoint { fill: var(--archmap-edge-stroke, #5b6b86); stroke: none; }
.archmap-arrowhead { fill: var(--archmap-edge-stroke, #5b6b86); }
.archmap-edge-label text { fill: var(--archmap-edge-label, #3a4a63); font: 400 11px var(--archmap-font, system-ui, sans-serif); }
.archmap-edge-label-bg { fill: var(--archmap-bg, #ffffff); opacity: 0.85; }
.archmap-faded { opacity: 0.18; }
.archmap-phase-absent { opacity: var(--archmap-phase-absent-opacity, 0.12); }
.archmap-phase-absent .archmap-node-shape, .archmap-phase-absent .archmap-node-shape-top, .archmap-phase-absent .archmap-edge-path { stroke-dasharray: 4 4; }
.archmap-lifecycle-planned .archmap-node-shape, .archmap-lifecycle-planned .archmap-node-shape-top { stroke-dasharray: 5 4; }
.archmap-lifecycle-planned .archmap-node-shape { fill-opacity: 0.55; }
.archmap-lifecycle-planned .archmap-edge-path { stroke-dasharray: 5 4; }
.archmap-lifecycle-deprecated .archmap-node-shape { stroke: var(--archmap-lifecycle-deprecated, #b45309); fill: var(--archmap-lifecycle-deprecated-fill, #fef3c7); }
.archmap-lifecycle-deprecated .archmap-node-shape-top { stroke: var(--archmap-lifecycle-deprecated, #b45309); }
.archmap-lifecycle-deprecated .archmap-node-shape-top-fill { fill: var(--archmap-lifecycle-deprecated-fill, #fef3c7); }
.archmap-lifecycle-deprecated .archmap-edge-path { stroke: var(--archmap-lifecycle-deprecated, #b45309); }
.archmap-lifecycle-deprecated .archmap-edge-startpoint { fill: var(--archmap-lifecycle-deprecated, #b45309); }
.archmap-lifecycle-deprecated .archmap-zone-box { stroke: var(--archmap-lifecycle-deprecated, #b45309); }
.archmap-lifecycle-removing .archmap-node-shape, .archmap-lifecycle-removing .archmap-node-shape-top { stroke: var(--archmap-lifecycle-removing, #b91c1c); stroke-dasharray: 5 4; }
.archmap-lifecycle-removing .archmap-edge-path { stroke: var(--archmap-lifecycle-removing, #b91c1c); stroke-dasharray: 5 4; }
.archmap-lifecycle-removing .archmap-edge-startpoint { fill: var(--archmap-lifecycle-removing, #b91c1c); }
.archmap-lifecycle-removing .archmap-zone-box { stroke: var(--archmap-lifecycle-removing, #b91c1c); }
.archmap-boundary-box { fill: var(--archmap-boundary-fill, rgba(247,240,220,0.48)); stroke: var(--archmap-boundary-stroke, #c0a044); stroke-width: 1.8; }
.archmap-boundary-label { fill: var(--archmap-boundary-label, #7d704b); font: 700 13px var(--archmap-font, system-ui, sans-serif); }
.archmap-selected .archmap-node-shape, .archmap-selected .archmap-node-shape-top { stroke: var(--archmap-selected, #2563eb); stroke-width: 3; }
.archmap-selected .archmap-node-shape-top-fill { fill: var(--archmap-node-fill, #ffffff); }
.archmap-selected .archmap-zone-box, .archmap-selected .archmap-boundary-box, .archmap-selected .archmap-layer-box, .archmap-selected .archmap-subgraph-box { stroke: var(--archmap-selected, #2563eb); stroke-width: 3; }
.archmap-selected .archmap-edge-path { stroke: var(--archmap-selected, #2563eb); stroke-width: 3; }
.archmap-selected .archmap-edge-startpoint { fill: var(--archmap-selected, #2563eb); }
.archmap-emphasis .archmap-node-shape, .archmap-emphasis .archmap-node-shape-top { stroke: var(--archmap-emphasis, #b3261e); stroke-width: 2.5; }
.archmap-emphasis .archmap-node-shape-top-fill { fill: var(--archmap-node-fill, #ffffff); }
.archmap-emphasis .archmap-edge-path { stroke: var(--archmap-emphasis, #b3261e); stroke-width: 1.8; }
.archmap-emphasis .archmap-edge-startpoint { fill: var(--archmap-emphasis, #b3261e); }
.archmap-node.archmap-label-endpoint .archmap-node-shape,
.archmap-node.archmap-label-endpoint .archmap-node-shape-top { stroke: var(--archmap-label-endpoint, #2563eb); stroke-width: 3; filter: drop-shadow(0 0 5px rgba(37,99,235,0.32)); }
.archmap-node.archmap-label-endpoint .archmap-node-label { fill: var(--archmap-label-endpoint, #1d4ed8); font-weight: 800; }
.archmap-arrowhead-emph { fill: var(--archmap-emphasis, #b3261e); }
.archmap-badge { fill: var(--archmap-badge, #7a4f9a); font: 600 10px var(--archmap-font, system-ui, sans-serif); }
.archmap-auth-badge rect { fill: var(--archmap-auth-badge-fill, #fff7ed); stroke: var(--archmap-auth-badge-stroke, #b3261e); stroke-width: 1.2; }
.archmap-auth-badge text { fill: var(--archmap-auth-badge-text, #7f1d1d); font: 800 11px var(--archmap-font, system-ui, sans-serif); letter-spacing: 0; }
.archmap-auth-badge-icon-fill { fill: var(--archmap-auth-badge-stroke, #b3261e); stroke: none; }
.archmap-auth-badge-icon-stroke { fill: none; stroke: var(--archmap-auth-badge-stroke, #b3261e); stroke-width: 1.8; stroke-linecap: round; }
.archmap-data-badge rect { fill: var(--archmap-data-badge-fill, #eef9f5); stroke: var(--archmap-data-badge-stroke, #16846d); stroke-width: 1; }
.archmap-data-badge text { fill: var(--archmap-data-badge-text, #0f5f4e); font: 700 10px var(--archmap-font, system-ui, sans-serif); }
.archmap-permission-badge rect { fill: var(--archmap-permission-badge-fill, #f6f0ff); stroke: var(--archmap-permission, #7a4f9a); stroke-width: 1; }
.archmap-permission-badge text { fill: var(--archmap-permission, #7a4f9a); font: 700 10px var(--archmap-font, system-ui, sans-serif); }
.archmap-validation-badge rect { fill: var(--archmap-validation-badge-fill, #fff7ed); stroke: var(--archmap-validation, #c2410c); stroke-width: 1; }
.archmap-validation-badge text { fill: var(--archmap-validation, #c2410c); font: 800 10px var(--archmap-font, system-ui, sans-serif); }
.archmap-validation-level-error { --archmap-validation-level-fill: #fff1f2; --archmap-validation-level-stroke: #b3261e; --archmap-validation-level-text: #7f1d1d; --archmap-validation-level-weight: 900; }
.archmap-validation-level-warning { --archmap-validation-level-fill: #fff7ed; --archmap-validation-level-stroke: #c2410c; --archmap-validation-level-text: #9a3412; --archmap-validation-level-weight: 800; }
.archmap-validation-level-suggestion { --archmap-validation-level-fill: #eff6ff; --archmap-validation-level-stroke: #2563eb; --archmap-validation-level-text: #1d4ed8; --archmap-validation-level-weight: 700; }
.archmap-validation-level-info { --archmap-validation-level-fill: #f1f5f9; --archmap-validation-level-stroke: #64748b; --archmap-validation-level-text: #475569; --archmap-validation-level-weight: 600; }
.archmap-validation-badge.archmap-validation-level-error rect,
.archmap-validation-badge.archmap-validation-level-warning rect,
.archmap-validation-badge.archmap-validation-level-suggestion rect,
.archmap-validation-badge.archmap-validation-level-info rect { fill: var(--archmap-validation-level-fill); stroke: var(--archmap-validation-level-stroke); stroke-width: 1.2; }
.archmap-validation-badge.archmap-validation-level-error text,
.archmap-validation-badge.archmap-validation-level-warning text,
.archmap-validation-badge.archmap-validation-level-suggestion text,
.archmap-validation-badge.archmap-validation-level-info text { fill: var(--archmap-validation-level-text); font-weight: var(--archmap-validation-level-weight); }
.archmap-edge-badge rect { fill: var(--archmap-edge-badge-fill, #ffffff); stroke: var(--archmap-edge-badge-stroke, #5b6b86); stroke-width: 1.1; opacity: 0.96; }
.archmap-edge-badge text { fill: var(--archmap-edge-badge-text, #1f2937); font: 800 10px var(--archmap-font, system-ui, sans-serif); letter-spacing: 0; }
.archmap-edge-badge-icon-stroke { fill: none; stroke: var(--archmap-edge-badge-stroke, #5b6b86); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.archmap-edge-badge-icon-fill { fill: var(--archmap-edge-badge-stroke, #5b6b86); stroke: none; }
.archmap-popup-trigger { cursor: pointer; }
.archmap-popup-trigger:focus rect { stroke-width: 2; }
.archmap-auth-summary { --archmap-edge-badge-fill: var(--archmap-auth-badge-fill, #fff7ed); --archmap-edge-badge-stroke: var(--archmap-auth-badge-stroke, #b3261e); --archmap-edge-badge-text: var(--archmap-auth-badge-text, #7f1d1d); }
.archmap-data-summary { --archmap-edge-badge-fill: var(--archmap-data-badge-fill, #eef9f5); --archmap-edge-badge-stroke: var(--archmap-data-badge-stroke, #16846d); --archmap-edge-badge-text: var(--archmap-data-badge-text, #0f5f4e); }
.archmap-boundary-summary { --archmap-edge-badge-fill: var(--archmap-boundary-badge-fill, #fffaf0); --archmap-edge-badge-stroke: var(--archmap-boundary-stroke, #c0a044); --archmap-edge-badge-text: var(--archmap-boundary-label, #7d704b); }
.archmap-permission-summary { --archmap-edge-badge-fill: var(--archmap-permission-badge-fill, #f6f0ff); --archmap-edge-badge-stroke: var(--archmap-permission, #7a4f9a); --archmap-edge-badge-text: var(--archmap-permission, #7a4f9a); }
.archmap-validation-summary { --archmap-edge-badge-fill: var(--archmap-validation-badge-fill, #fff7ed); --archmap-edge-badge-stroke: var(--archmap-validation, #c2410c); --archmap-edge-badge-text: var(--archmap-validation, #c2410c); }
.archmap-validation-summary.archmap-validation-level-error,
.archmap-validation-summary.archmap-validation-level-warning,
.archmap-validation-summary.archmap-validation-level-suggestion,
.archmap-validation-summary.archmap-validation-level-info { --archmap-edge-badge-fill: var(--archmap-validation-level-fill); --archmap-edge-badge-stroke: var(--archmap-validation-level-stroke); --archmap-edge-badge-text: var(--archmap-validation-level-text); }
.archmap-validation-summary.archmap-validation-level-error text,
.archmap-validation-summary.archmap-validation-level-warning text,
.archmap-validation-summary.archmap-validation-level-suggestion text,
.archmap-validation-summary.archmap-validation-level-info text { font-weight: var(--archmap-validation-level-weight); }
.archmap-overlay-edge .archmap-edge-path { stroke: var(--archmap-permission, #7a4f9a); stroke-width: 2; stroke-dasharray: 6 4; }
.archmap-overlay-edge .archmap-edge-startpoint { fill: var(--archmap-permission, #7a4f9a); }
.archmap-overlay-edge .archmap-edge-label text { fill: var(--archmap-permission, #7a4f9a); font-weight: 600; }
.archmap-overlay-summary rect { fill: var(--archmap-bg, #ffffff); stroke: var(--archmap-permission, #7a4f9a); stroke-width: 1; opacity: 0.94; }
.archmap-overlay-summary text { fill: var(--archmap-permission, #7a4f9a); font: 600 10px var(--archmap-font, system-ui, sans-serif); }
`.trim();
function Tr(e) {
  if (!(e == null || e === ""))
    return Array.isArray(e) ? e.length ? e.join(", ") : void 0 : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function ve(e, t, n) {
  Tr(n) !== void 0 && e.push({ label: t, value: n });
}
function Ua(e, t, n) {
  var r, o;
  return ((r = e.target) == null ? void 0 : r.type) === t && e.target.id === n || ((o = e.ref) == null ? void 0 : o.kind) === t && e.ref.id === n;
}
function Ot(e, t, n) {
  return zt(e), e.diagnostics.filter((r) => Ua(r, t, n));
}
function Ya(e, t) {
  return e.permissions.filter((n) => (typeof n.resource == "string" ? n.resource : n.resource.id) === t.id || n.principal === t.id || n.principal === t.principal);
}
function Ka(e, t) {
  return e.identities.filter((n) => {
    const r = n.attachedTo;
    return Array.isArray(r) ? r.includes(t.id) : r === t.id;
  });
}
function Za(e, t) {
  return e.data.filter((n) => {
    var r, o;
    return ((r = n.storedIn) == null ? void 0 : r.includes(t.id)) || ((o = n.processedBy) == null ? void 0 : o.includes(t.id));
  });
}
function Xa(e, t) {
  return e.edges.filter((n) => {
    var r;
    return (r = n.boundaryCrossing) == null ? void 0 : r.crosses.includes(t.id);
  });
}
function Qa(e, t) {
  return e.zones.filter((n) => n.parent === t.id);
}
function Ja(e) {
  return (e.resolvedContains ?? []).filter((t) => t.type === "node").map((t) => t.id);
}
function es(e) {
  return (e.resolvedContains ?? []).filter((t) => t.type === "zone").map((t) => t.id);
}
function ts(e, t) {
  const n = [];
  ve(n, "id", t.id), ve(n, "label", t.label), ve(n, "zone", t.zone), ve(n, "resolved zone", t.resolvedZone), ve(n, "layer", t.layer), ve(n, "kind", t.kind), ve(n, "provider", t.provider), ve(n, "principal", t.principal), ve(n, "placement", t.placement), ve(n, "tags", t.tags), ve(n, "description", t.description), ve(n, "stored data", e.data.filter((o) => {
    var a;
    return (a = o.storedIn) == null ? void 0 : a.includes(t.id);
  }).map((o) => o.id)), ve(n, "processed data", e.data.filter((o) => {
    var a;
    return (a = o.processedBy) == null ? void 0 : a.includes(t.id);
  }).map((o) => o.id)), ve(n, "attached identities", Ka(e, t).map((o) => o.id)), ve(n, "related permissions", Ya(e, t).map((o) => o.id)), ve(n, "related data", Za(e, t).map((o) => o.id)), ve(n, "inferred fields", t.inferred);
  const r = Ot(e, "node", t.id);
  return { selection: { type: "node", id: t.id }, title: t.label || t.id, fields: n, diagnostics: r };
}
function ns(e, t) {
  const n = [];
  ve(n, "id", t.id), ve(n, "from", t.from), ve(n, "to", t.to), ve(n, "label", t.label), ve(n, "graph label", t.graphLabel), ve(n, "flow", t.flow), ve(n, "protocol", t.protocol), ve(n, "auth", t.auth), ve(n, "data", t.dataIds), ve(n, "principal", t.principal), ve(n, "networkPath", t.networkPath), ve(n, "boundaryCrossing", t.boundaryCrossing), ve(n, "inferred fields", t.inferred);
  const r = Ot(e, "edge", t.id);
  return { selection: { type: "edge", id: t.id }, title: t.label || t.id, fields: n, diagnostics: r };
}
function os(e, t) {
  const n = [];
  ve(n, "id", t.id), ve(n, "label", t.label), ve(n, "kind", t.kind), ve(n, "provider", t.provider), ve(n, "parent", t.parent), ve(n, "child zones", Qa(e, t).map((o) => o.id).concat(es(t))), ve(n, "contained nodes", Ja(t)), ve(n, "owner", t.owner), ve(n, "trust level", t.trustLevel), ve(n, "description", t.description);
  const r = Ot(e, "zone", t.id);
  return { selection: { type: "zone", id: t.id }, title: t.label || t.id, fields: n, diagnostics: r };
}
function rs(e, t) {
  var o;
  const n = [];
  ve(n, "id", t.id), ve(n, "label", t.label), ve(n, "kind", t.kind), ve(n, "contains", ((o = t.resolvedContains) == null ? void 0 : o.map((a) => `${a.type}:${a.id}`)) ?? t.contains), ve(n, "related zone", t.zone), ve(n, "crossing edges", Xa(e, t).map((a) => a.id)), ve(n, "description", t.description);
  const r = Ot(e, "boundary", t.id);
  return { selection: { type: "boundary", id: t.id }, title: t.label || t.id, fields: n, diagnostics: r };
}
function is(e, t) {
  const n = [];
  ve(n, "id", t.id), ve(n, "label", t.label), ve(n, "classification", t.classification), ve(n, "stored in", t.storedIn), ve(n, "processed by", t.processedBy), ve(n, "flows", t.flows), ve(n, "storage", t.storage), ve(n, "retention", t.retention), ve(n, "description", t.description);
  const r = Ot(e, "data", t.id);
  return { selection: { type: "data", id: t.id }, title: t.label || t.id, fields: n, diagnostics: r };
}
function as(e, t) {
  const n = [];
  ve(n, "id", t.id), ve(n, "principal", t.principal), ve(n, "action", t.action), ve(n, "resource", t.resource), ve(n, "effect", t.effect), ve(n, "role", t.role), ve(n, "condition", t.condition), ve(n, "description", t.description);
  const r = Ot(e, "permission", t.id);
  return { selection: { type: "permission", id: t.id }, title: t.id, fields: n, diagnostics: r };
}
function ss(e, t) {
  const n = [];
  ve(n, "id", t.id), ve(n, "kind", t.kind), ve(n, "provider", t.provider), ve(n, "attached to", t.attachedTo), ve(n, "description", t.description);
  const r = Ot(e, "identity", t.id);
  return { selection: { type: "identity", id: t.id }, title: t.id, fields: n, diagnostics: r };
}
function cs(e, t) {
  zt(e);
  const n = e.diagnostics[Number(t)] ?? e.diagnostics.find((o) => o.code === t);
  if (!n) return;
  const r = [];
  return ve(r, "level", n.level ?? n.severity), ve(r, "code", n.code), ve(r, "message", n.message), ve(r, "target", n.target), ve(r, "ref", n.ref), { selection: { type: "diagnostic", id: t }, title: n.code, fields: r, diagnostics: [n] };
}
function ls(e, t) {
  switch (t.type) {
    case "node": {
      const n = e.nodes.find((r) => r.id === t.id);
      return n ? ts(e, n) : void 0;
    }
    case "edge": {
      const n = e.edges.find((r) => r.id === t.id);
      return n ? ns(e, n) : void 0;
    }
    case "zone": {
      const n = e.zones.find((r) => r.id === t.id);
      return n ? os(e, n) : void 0;
    }
    case "boundary": {
      const n = e.boundaries.find((r) => r.id === t.id);
      return n ? rs(e, n) : void 0;
    }
    case "data": {
      const n = e.data.find((r) => r.id === t.id);
      return n ? is(e, n) : void 0;
    }
    case "permission": {
      const n = e.permissions.find((r) => r.id === t.id);
      return n ? as(e, n) : void 0;
    }
    case "identity": {
      const n = e.identities.find((r) => r.id === t.id);
      return n ? ss(e, n) : void 0;
    }
    case "diagnostic":
      return cs(e, t.id);
  }
}
function ds(e) {
  const t = Tr(e.value);
  return t === void 0 ? "" : `<dt>${We(e.label)}</dt><dd>${We(t)}</dd>`;
}
function ps(e, t) {
  const n = t ? ls(e, t) : void 0;
  if (!n)
    return '<div class="archmap-inspector" role="complementary"><p class="archmap-inspector-empty">No selection</p></div>';
  const r = n.fields.map(ds).join(""), o = n.diagnostics.map((a) => `<li class="archmap-inspector-diagnostic archmap-diagnostic-${We(a.level ?? a.severity)}"><strong>${We(a.code)}</strong>: ${We(a.message)}</li>`).join("");
  return `<div class="archmap-inspector" role="complementary" data-type="${We(n.selection.type)}" data-id="${We(n.selection.id)}"><h3>${We(n.title)}</h3><dl>${r}</dl><div class="archmap-inspector-diagnostics"><strong>diagnostics</strong><ul>${o || "<li>none</li>"}</ul></div></div>`;
}
function bn(e, t, n) {
  const r = ps(e, t), o = typeof n == "string" ? typeof document < "u" ? document.querySelector(n) ?? void 0 : void 0 : n ?? void 0;
  return o && "innerHTML" in o && (o.innerHTML = r), r;
}
const xn = 1.35;
function Br(e, t) {
  return e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? Math.max(1, t) : 1;
}
const Or = 0.1, Nr = 8;
function us(e, t, n = 16) {
  const r = Math.max(1, t.width - n * 2), o = Math.max(1, t.height - n * 2), a = e.width > 0 ? e.width : 1, s = e.height > 0 ? e.height : 1, d = Dr(Math.min(r / a, o / s), Or, Nr);
  return {
    scale: d,
    x: (t.width - a * d) / 2,
    y: (t.height - s * d) / 2
  };
}
function Dr(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function fs(e) {
  return !!e && typeof e.querySelector == "function" && typeof e.addEventListener == "function";
}
function hs(e) {
  return !!e && typeof e.nodeType == "number";
}
function Rr(e) {
  const t = e.parentElement;
  if (t) return t;
  const n = e.parentNode;
  return n && n.nodeType === 1 ? n : null;
}
function gs(e) {
  return hs(e) ? e.nodeType === 1 ? e : Rr(e) : null;
}
function Wt(e, t, n) {
  let r = gs(e);
  for (; r; ) {
    if (typeof r.matches == "function" && r.matches(t)) return r;
    if (n && r === n) return null;
    r = Rr(r);
  }
  return null;
}
function ms(e) {
  const t = e.trim();
  if (!t) return [];
  try {
    const n = JSON.parse(t);
    if (n && typeof n == "object" && !Array.isArray(n))
      return Object.entries(n).map(([r, o]) => ({
        key: r,
        value: typeof o == "string" ? o : JSON.stringify(o, null, 2)
      }));
  } catch {
  }
  return t.split(/\n+/).filter(Boolean).map((n) => {
    const r = n.indexOf(":");
    return r > 0 && r < 48 ? { key: n.slice(0, r).trim(), value: n.slice(r + 1).trim() } : { value: n.trim() };
  });
}
function ys(e) {
  Object.assign(e.style, {
    position: "fixed",
    zIndex: "2147483647",
    minWidth: "220px",
    maxWidth: "440px",
    maxHeight: "360px",
    overflow: "auto",
    padding: "10px 12px",
    border: "1px solid rgba(91, 107, 134, 0.36)",
    borderRadius: "8px",
    background: "rgba(255, 255, 255, 0.98)",
    boxShadow: "0 16px 40px rgba(15, 23, 42, 0.18)",
    color: "#1f2937",
    font: "12px system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    lineHeight: "1.45",
    pointerEvents: "auto"
  });
}
function bs(e) {
  const t = e.getBoundingClientRect();
  if (t.width > 0 || t.height > 0) return t;
  const n = Array.from(e.children).map((d) => d.getBoundingClientRect()).filter((d) => d.width > 0 || d.height > 0);
  if (!n.length) return t;
  const r = Math.min(...n.map((d) => d.left)), o = Math.max(...n.map((d) => d.right)), a = Math.min(...n.map((d) => d.top)), s = Math.max(...n.map((d) => d.bottom));
  return { left: r, right: o, top: a, bottom: s, width: o - r, height: s - a };
}
function _o(e) {
  e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation();
}
function xs(e, t, n) {
  var h, g;
  const r = bs(t), o = n.documentElement.clientWidth || ((h = n.defaultView) == null ? void 0 : h.innerWidth) || 1024, a = n.documentElement.clientHeight || ((g = n.defaultView) == null ? void 0 : g.innerHeight) || 768;
  let s = r.left, d = r.bottom + 8;
  const l = 10, p = e.offsetWidth, m = e.offsetHeight;
  s + p + l > o && (s = Math.max(l, r.right - p)), d + m + l > a && (d = Math.max(l, r.top - m - 8)), e.style.left = `${Math.max(l, s)}px`, e.style.top = `${Math.max(l, d)}px`;
}
function vs(e) {
  const t = e.ownerDocument ?? document;
  let n, r, o = [];
  const a = () => {
    for (const v of o) v.classList.remove("archmap-label-endpoint");
    o = [];
  }, s = (v) => {
    a();
    const E = Wt(v, ".archmap-edge", e) ?? Wt(v, ".archmap-overlay-edge", e), O = E == null ? void 0 : E.getAttribute("data-from"), H = E == null ? void 0 : E.getAttribute("data-to");
    if (!(!O || !H || typeof e.querySelectorAll != "function")) {
      o = Array.from(e.querySelectorAll(".archmap-node[data-id]")).filter((C) => C.getAttribute("data-id") === O || C.getAttribute("data-id") === H);
      for (const C of o) C.classList.add("archmap-label-endpoint");
    }
  }, d = () => {
    n == null || n.remove(), n = void 0, r == null || r.removeAttribute("aria-expanded"), r = void 0, a(), t.removeEventListener("pointerdown", l, !0), t.removeEventListener("keydown", p, !0);
  }, l = (v) => {
    const E = v.target;
    E && (n != null && n.contains(E) || r != null && r.contains(E)) || d();
  }, p = (v) => {
    v.key === "Escape" && d();
  }, m = (v) => {
    const E = v.getAttribute("data-archmap-popup-title") ?? "Details", O = v.getAttribute("data-archmap-popup-detail") ?? "", H = ms(O);
    d(), r = v, v.setAttribute("aria-expanded", "true"), s(v);
    const C = t.createElement("div");
    C.className = "archmap-label-popup", C.setAttribute("role", "dialog"), ys(C);
    const _ = t.createElement("div");
    if (_.textContent = E, Object.assign(_.style, {
      fontWeight: "800",
      marginBottom: H.length ? "8px" : "0",
      color: "#0f172a"
    }), C.append(_), H.length) {
      const R = t.createElement("div");
      Object.assign(R.style, {
        display: "grid",
        gridTemplateColumns: "max-content minmax(0, 1fr)",
        gap: "5px 10px",
        whiteSpace: "pre-wrap"
      });
      for (const oe of H)
        if (oe.key) {
          const P = t.createElement("div");
          P.textContent = oe.key, Object.assign(P.style, { color: "#64748b", fontWeight: "700" });
          const T = t.createElement("div");
          T.textContent = oe.value, Object.assign(T.style, { color: "#1f2937", overflowWrap: "anywhere" }), R.append(P, T);
        } else {
          const P = t.createElement("div");
          P.textContent = oe.value, Object.assign(P.style, {
            gridColumn: "1 / -1",
            color: "#1f2937",
            overflowWrap: "anywhere"
          }), R.append(P);
        }
      C.append(R);
    }
    t.body.append(C), n = C, xs(C, v, t), t.addEventListener("pointerdown", l, !0), t.addEventListener("keydown", p, !0);
  }, h = (v) => {
    const E = Wt(v.target, ".archmap-popup-trigger", e);
    E && (_o(v), E === r && n ? d() : m(E));
  }, g = (v) => {
    if (v.key !== "Enter" && v.key !== " ") return;
    const E = Wt(v.target, ".archmap-popup-trigger", e);
    E && (_o(v), E === r && n ? d() : m(E));
  };
  return e.addEventListener("click", h, !0), e.addEventListener("keydown", g, !0), {
    dispose() {
      d(), e.removeEventListener("click", h, !0), e.removeEventListener("keydown", g, !0);
    }
  };
}
function ko(e, t) {
  var n;
  return typeof ((n = e == null ? void 0 : e.classList) == null ? void 0 : n.contains) == "function" && e.classList.contains(t);
}
function ws(e, t, n) {
  return Wt(e, ".archmap-popup-trigger", t) ? !1 : Wt(
    e,
    ".archmap-node[data-abstraction-key],.archmap-zone[data-id],.archmap-subgraph[data-id]",
    t
  ) ? ko(t, "archmap-abstraction-locked") || ko(n, "archmap-abstraction-locked") : !0;
}
function _s(e, t) {
  const n = e.querySelector("svg"), r = { fit() {
  }, reset() {
  }, get: () => ({ scale: 1, x: 0, y: 0 }), dispose() {
  } };
  if (!n) return r;
  n.style.transformOrigin = "0 0", e.style.overflow = e.style.overflow || "hidden", e.style.touchAction = "none";
  let o = t ? { ...t } : { scale: 1, x: 0, y: 0 };
  const a = () => {
    n.style.transform = `translate(${o.x.toFixed(2)}px, ${o.y.toFixed(2)}px) scale(${o.scale})`;
  }, s = () => {
    const C = n.viewBox.baseVal;
    return C && C.width > 0 ? { width: C.width, height: C.height } : { width: n.clientWidth || 1, height: n.clientHeight || 1 };
  }, d = () => {
    const C = e.getBoundingClientRect();
    o = us(s(), { width: C.width, height: C.height }), a();
  }, l = () => {
    o = { scale: 1, x: 0, y: 0 }, a();
  }, p = (C, _, R) => {
    const oe = Dr(o.scale * C, Or, Nr);
    o = { scale: oe, x: _ - (_ - o.x) / o.scale * oe, y: R - (R - o.y) / o.scale * oe }, a();
  }, m = (C) => {
    C.preventDefault();
    const _ = e.getBoundingClientRect(), R = Br(C, _.height), oe = C.deltaX * R, P = C.deltaY * R;
    if (C.ctrlKey) {
      p(Math.exp(-P * 15e-4), C.clientX - _.left, C.clientY - _.top);
      return;
    }
    const T = C.shiftKey && Math.abs(oe) < Math.abs(P) ? P : oe;
    o = {
      ...o,
      x: o.x - T * xn,
      y: o.y - P * xn
    }, a();
  };
  let h = !1, g = 0, v = 0;
  const E = (C) => {
    var _;
    ws(C.target, e, n) && (h = !0, g = C.clientX, v = C.clientY, (_ = e.setPointerCapture) == null || _.call(e, C.pointerId), e.style.cursor = "grabbing");
  }, O = (C) => {
    h && (o = { ...o, x: o.x + (C.clientX - g), y: o.y + (C.clientY - v) }, g = C.clientX, v = C.clientY, a());
  }, H = (C) => {
    var _;
    h = !1, (_ = e.releasePointerCapture) == null || _.call(e, C.pointerId), e.style.cursor = "";
  };
  return e.addEventListener("wheel", m, { passive: !1 }), e.addEventListener("pointerdown", E), e.addEventListener("pointermove", O), e.addEventListener("pointerup", H), e.addEventListener("pointerleave", H), t ? a() : d(), {
    fit: d,
    reset: l,
    get: () => ({ ...o }),
    dispose() {
      e.removeEventListener("wheel", m), e.removeEventListener("pointerdown", E), e.removeEventListener("pointermove", O), e.removeEventListener("pointerup", H), e.removeEventListener("pointerleave", H), n.style.transform = "";
    }
  };
}
const ks = [
  { value: "overview", label: "Overview" },
  { value: "layer", label: "Layer" },
  { value: "prototype", label: "Prototype" }
], Ms = [
  { value: "2d", label: "2D" },
  { value: "3d", label: "3D" }
], Ss = [
  { value: "subgraph", label: "subgraph" },
  { value: "zone", label: "zone" },
  { value: "auth", label: "auth" },
  { value: "dataflow", label: "dataflow" },
  { value: "boundary", label: "boundary" },
  { value: "permission", label: "permission" },
  { value: "validation", label: "validation" },
  { value: "timeline", label: "timeline" }
], As = ["toggleSize", "fit", "lock", "download", "fullscreen"], Mo = "archmap-diagram-tags-style", Es = {
  toggleSize: "Minimize tags",
  expand: "Expand tags",
  minimize: "Minimize tags",
  fit: "Fit diagram",
  reset: "Reset zoom",
  download: "Export PNG",
  fullscreen: "Fullscreen",
  lock: "Lock component expansion"
}, Cs = {
  toggleSize: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8"/><path d="m9 15 3-3 3 3"/>',
  toggleSizeOpen: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8"/><path d="m9 15 3-3 3 3"/>',
  toggleSizeClosed: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8"/><path d="m9 12 3 3 3-3"/>',
  expand: '<path d="M8 3H3v5"/><path d="M16 3h5v5"/><path d="M8 21H3v-5"/><path d="M16 21h5v-5"/>',
  minimize: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 15h8"/>',
  fit: '<path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/><circle cx="12" cy="12" r="3"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v6h6"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  fullscreen: '<path d="M8 3H3v5"/><path d="M16 3h5v5"/><path d="M8 21H3v-5"/><path d="M16 21h5v-5"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>'
};
function Is(e = document) {
  if (e.getElementById(Mo)) return;
  const t = e.createElement("style");
  t.id = Mo, t.textContent = `
.archmap-diagram-tags{position:sticky;top:12px;left:12px;z-index:5;width:min(740px,calc(100% - 24px));margin-bottom:-42px;display:flex;align-items:flex-start;gap:8px;pointer-events:none}
.archmap-diagram-tags-panel{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px;border:1px solid rgba(148,163,184,.45);border-radius:8px;background:rgba(255,255,255,.92);box-shadow:0 10px 28px rgba(28,39,51,.12);backdrop-filter:blur(8px)}
.archmap-diagram-tags-panel.is-minimized .archmap-diagram-tags-group{display:none}
.archmap-diagram-tags-panel.is-expanded{width:min(960px,calc(100vw - 420px))}
.archmap-diagram-tags-group{display:inline-flex;align-items:center;gap:5px;border:0;padding:0;margin:0 4px 0 0;min-width:0}
.archmap-diagram-tags-label{font-size:11px;font-weight:700;color:#64748b;margin-right:2px;white-space:nowrap}
.archmap-diagram-tag{display:inline-flex;align-items:center;gap:5px;min-height:24px;padding:3px 8px;border:1px solid #cbd5e1;border-radius:999px;background:#f8fafc;color:#334155;font:600 12px system-ui,sans-serif;white-space:nowrap;cursor:pointer}
.archmap-diagram-tag input{margin:0;accent-color:#34507a}
.archmap-diagram-tag.is-active{background:#e6edf7;border-color:#7892bd;color:#213a63}
.archmap-diagram-tag-action{min-width:28px;min-height:26px;padding:3px 8px;border-radius:999px;background:#eef2f7;color:#334155;border:1px solid #cbd5e1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.archmap-diagram-tag-action.is-active{background:#e6edf7;border-color:#7892bd;color:#213a63}
.archmap-diagram-tag-action svg{width:15px;height:15px;display:block;stroke:currentColor}
.archmap-diagram-tags-timeline{gap:6px}
.archmap-diagram-tag-phase-step{min-width:24px;min-height:24px;padding:2px 6px;border-radius:999px;background:#eef2f7;color:#334155;border:1px solid #cbd5e1;cursor:pointer;font:700 12px system-ui,sans-serif}
.archmap-diagram-tag-phase-step:disabled{opacity:.4;cursor:default}
.archmap-diagram-tag-phase-range{width:110px;accent-color:#34507a;margin:0}
.archmap-diagram-tag-phase-label{font:700 12px system-ui,sans-serif;color:#213a63;white-space:nowrap}
`, e.head.appendChild(t);
}
function Ls(e) {
  var R, oe, P, T, le, Se, $e, S, he, Be, Ie;
  const t = e.target.ownerDocument ?? document;
  Is(t);
  const n = e.views ?? ks, r = e.renderModes ?? Ms, o = e.overlays ?? Ss, a = e.actions ?? As, s = { views: "Views", renderModes: "Render modes", overlays: "Add info", ...e.labels }, d = { baseView: "base-view", renderMode: "render-mode", overlay: "overlay", ...e.names }, l = e.timeline && e.timeline.phases.length > 0 ? e.timeline : void 0;
  let p = {
    baseView: ((R = e.state) == null ? void 0 : R.baseView) ?? ((oe = n[0]) == null ? void 0 : oe.value) ?? "overview",
    renderMode: ((P = e.state) == null ? void 0 : P.renderMode) ?? ((T = r[0]) == null ? void 0 : T.value) ?? "2d",
    overlays: [...((le = e.state) == null ? void 0 : le.overlays) ?? []],
    abstractionLocked: ((Se = e.state) == null ? void 0 : Se.abstractionLocked) ?? !1,
    fullscreen: (($e = e.state) == null ? void 0 : $e.fullscreen) ?? !1,
    minimized: ((S = e.state) == null ? void 0 : S.minimized) ?? !1,
    expanded: ((he = e.state) == null ? void 0 : he.expanded) ?? !1,
    phase: ((Be = e.state) == null ? void 0 : Be.phase) ?? ((Ie = l == null ? void 0 : l.phases[0]) == null ? void 0 : Ie.value)
  };
  const m = t.createElement("div");
  m.className = "archmap-diagram-tags";
  const h = t.createElement("div");
  h.className = "archmap-diagram-tags-panel", m.appendChild(h);
  const g = (B, D) => {
    const W = D === "lock" && !p.abstractionLocked ? "unlock" : D === "toggleSize" ? p.minimized ? "toggleSizeClosed" : "toggleSizeOpen" : D;
    B.replaceChildren();
    const Z = t.createElementNS("http://www.w3.org/2000/svg", "svg");
    Z.setAttribute("viewBox", "0 0 24 24"), Z.setAttribute("fill", "none"), Z.setAttribute("stroke-width", "2"), Z.innerHTML = Cs[W], B.appendChild(Z);
    const k = D === "lock" ? p.abstractionLocked ? "Unlock component expansion" : "Lock component expansion" : D === "toggleSize" ? p.minimized ? "Expand tags" : "Minimize tags" : Es[D];
    B.title = k, B.ariaLabel = k, B.classList.toggle("is-active", D === "lock" && !!p.abstractionLocked);
  }, v = () => {
    if (h.classList.toggle("is-minimized", !!p.minimized), h.classList.toggle("is-expanded", !!p.expanded), h.querySelectorAll('input[type="radio"]').forEach((B) => {
      var W;
      const D = B.name === d.baseView ? B.value === p.baseView : B.value === p.renderMode;
      B.checked = D, (W = B.closest(".archmap-diagram-tag")) == null || W.classList.toggle("is-active", D);
    }), h.querySelectorAll('input[type="checkbox"]').forEach((B) => {
      var W;
      const D = p.overlays.includes(B.value);
      B.checked = D, (W = B.closest(".archmap-diagram-tag")) == null || W.classList.toggle("is-active", D);
    }), h.querySelectorAll("[data-archmap-action]").forEach((B) => {
      g(B, B.dataset.archmapAction);
    }), l) {
      const B = Math.max(0, l.phases.findIndex((w) => w.value === p.phase)), D = l.phases[B], W = h.querySelector(".archmap-diagram-tag-phase-range");
      W && (W.value = String(B));
      const Z = h.querySelector(".archmap-diagram-tag-phase-label");
      Z && (Z.textContent = (D == null ? void 0 : D.label) ?? (D == null ? void 0 : D.value) ?? "");
      const k = h.querySelector(".archmap-diagram-tag-phase-prev");
      k && (k.disabled = B <= 0);
      const A = h.querySelector(".archmap-diagram-tag-phase-next");
      A && (A.disabled = B >= l.phases.length - 1);
    }
  }, E = (B) => {
    var D;
    return (D = e.onChange) == null ? void 0 : D.call(e, { ...p, overlays: [...p.overlays] }, B);
  }, O = (B) => {
    var D;
    return (D = e.onAction) == null ? void 0 : D.call(e, B, { ...p, overlays: [...p.overlays] });
  }, H = (B) => {
    const D = t.createElement("button");
    D.type = "button", D.className = "archmap-diagram-tag-action", D.dataset.archmapAction = B, D.addEventListener("click", () => {
      B === "expand" && (p = { ...p, expanded: !0, minimized: !1 }), B === "minimize" && (p = { ...p, expanded: !1, minimized: !0 }), B === "toggleSize" && (p = { ...p, expanded: !1, minimized: !p.minimized }), B === "lock" && (p = { ...p, abstractionLocked: !p.abstractionLocked }), v(), O(B);
    }), h.appendChild(D);
  }, C = (B, D, W) => {
    const Z = t.createElement("fieldset");
    Z.className = "archmap-diagram-tags-group";
    const k = t.createElement("span");
    k.className = "archmap-diagram-tags-label", k.textContent = B, Z.appendChild(k);
    for (const A of W) {
      const w = t.createElement("label");
      w.className = "archmap-diagram-tag";
      const V = t.createElement("input");
      V.type = D === "overlay" ? "checkbox" : "radio", V.name = D === "baseView" ? d.baseView : D === "renderMode" ? d.renderMode : d.overlay, V.value = A.value, V.addEventListener("change", () => {
        D === "baseView" && V.checked && (p = { ...p, baseView: A.value }), D === "renderMode" && V.checked && (p = { ...p, renderMode: A.value }), D === "overlay" && (p = V.checked ? { ...p, overlays: [.../* @__PURE__ */ new Set([...p.overlays, A.value])] } : { ...p, overlays: p.overlays.filter((X) => X !== A.value) }), v(), E({ kind: D, value: A.value, checked: V.checked });
      }), w.append(V, t.createTextNode(A.label)), Z.appendChild(w);
    }
    h.appendChild(Z);
  }, _ = () => {
    if (!l) return;
    const B = t.createElement("fieldset");
    B.className = "archmap-diagram-tags-group archmap-diagram-tags-timeline";
    const D = t.createElement("span");
    D.className = "archmap-diagram-tags-label", D.textContent = l.label ?? "Phase";
    const W = (X) => {
      const Ee = l.phases[Math.max(0, Math.min(l.phases.length - 1, X))];
      !Ee || Ee.value === p.phase || (p = { ...p, phase: Ee.value }, v(), E({ kind: "phase", value: Ee.value, checked: !0 }));
    }, Z = () => Math.max(0, l.phases.findIndex((X) => X.value === p.phase)), k = t.createElement("button");
    k.type = "button", k.className = "archmap-diagram-tag-phase-step archmap-diagram-tag-phase-prev", k.textContent = "‹", k.title = "Previous phase", k.addEventListener("click", () => W(Z() - 1));
    const A = t.createElement("input");
    A.type = "range", A.className = "archmap-diagram-tag-phase-range", A.min = "0", A.max = String(l.phases.length - 1), A.step = "1", A.setAttribute("aria-label", l.label ?? "Timeline phase"), A.addEventListener("input", () => W(Number(A.value)));
    const w = t.createElement("button");
    w.type = "button", w.className = "archmap-diagram-tag-phase-step archmap-diagram-tag-phase-next", w.textContent = "›", w.title = "Next phase", w.addEventListener("click", () => W(Z() + 1));
    const V = t.createElement("span");
    V.className = "archmap-diagram-tag-phase-label", B.append(D, k, A, w, V), h.appendChild(B);
  };
  for (const B of a) H(B);
  return C(s.views, "baseView", n), C(s.renderModes, "renderMode", r), C(s.overlays, "overlay", o), _(), v(), e.target.replaceChildren(m), {
    element: m,
    getState: () => ({ ...p, overlays: [...p.overlays] }),
    setState(B) {
      p = { ...p, ...B, overlays: B.overlays ? [...B.overlays] : p.overlays }, v();
    },
    destroy() {
      m.remove();
    }
  };
}
function St(e) {
  return [...new Set(e)];
}
function an(e) {
  var n;
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    !r || r === "unknown" || t.set(r, (t.get(r) ?? 0) + 1);
  return (n = [...t.entries()].sort((r, o) => o[1] - r[1] || r[0].localeCompare(o[0]))[0]) == null ? void 0 : n[0];
}
function $s(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = n.parent;
    t.set(r, [...t.get(r) ?? [], n]);
  }
  return t;
}
function Fr(e) {
  const t = new Map(e.map((o) => [o.id, o])), n = /* @__PURE__ */ new Map(), r = (o) => {
    const a = n.get(o.id);
    if (a !== void 0) return a;
    const s = o.parent ? t.get(o.parent) : void 0, d = s ? r(s) + 1 : 0;
    return n.set(o.id, d), d;
  };
  for (const o of e) r(o);
  return n;
}
function zs(e) {
  const t = Object.values(e.graph.subgraphs);
  return t.length === 0 ? 0 : Math.max(0, ...Fr(t).values());
}
function Ps(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = n.parent;
    t.set(r, [...t.get(r) ?? [], n]);
  }
  for (const n of e)
    for (const r of n.resolvedContains ?? []) {
      if (r.type !== "zone") continue;
      const o = t.get(n.id) ?? [];
      if (!o.some((a) => a.id === r.id)) {
        const a = e.find((s) => s.id === r.id);
        a && t.set(n.id, [...o, a]);
      }
    }
  return t;
}
function Hr(e) {
  const t = new Map(e.map((o) => [o.id, o])), n = /* @__PURE__ */ new Map(), r = (o) => {
    const a = n.get(o.id);
    if (a !== void 0) return a;
    const s = o.parent ? t.get(o.parent) : void 0, d = s ? r(s) + 1 : 0;
    return n.set(o.id, d), d;
  };
  for (const o of e) r(o);
  return n;
}
function Ts(e) {
  return e.zones.length === 0 ? 0 : Math.max(0, ...Hr(e.zones).values());
}
function od(e, t = "subgraph") {
  return t === "zone" ? Ts(e) : zs(e);
}
function Wr(e, t, n, r = /* @__PURE__ */ new Set()) {
  if (r.has(e.id)) return /* @__PURE__ */ new Set();
  r.add(e.id);
  const o = /* @__PURE__ */ new Set();
  for (const a of e.members)
    n.has(a) && o.add(a);
  for (const a of t.get(e.id) ?? [])
    for (const s of Wr(a, t, n, r)) o.add(s);
  return r.delete(e.id), o;
}
function Mt(e, t) {
  return t.get(e) ?? e;
}
function Ut(e, t, n) {
  const r = e.target ? {
    type: e.target.type,
    id: e.target.type === "node" ? Mt(e.target.id, t) : e.target.type === "edge" ? n.get(e.target.id) ?? e.target.id : e.target.id
  } : void 0, o = e.ref ? {
    kind: e.ref.kind,
    id: e.ref.kind === "node" ? Mt(e.ref.id, t) : e.ref.kind === "edge" ? n.get(e.ref.id) ?? e.ref.id : e.ref.id
  } : void 0;
  return { ...e, ...r ? { target: r } : {}, ...o ? { ref: o } : {} };
}
function So(e, t, n = /* @__PURE__ */ new Set()) {
  return e.map((r) => {
    const o = r.contains ? St(r.contains.map((s) => Mt(s, t))) : r.contains, a = r.resolvedContains ? St(r.resolvedContains.map((s) => s.type === "node" ? `${s.type}:${Mt(s.id, t)}` : s.type === "zone" && n.has(s.id) ? `node:${s.id}` : `${s.type}:${s.id}`)).map((s) => {
      const [d, l] = s.split(":");
      return { type: d, id: l };
    }) : r.resolvedContains;
    return { ...r, ...o ? { contains: o } : {}, ...a ? { resolvedContains: a } : {} };
  });
}
function Bs(e, t, n) {
  return e.map((r) => ({
    ...r,
    storedIn: r.storedIn ? St(r.storedIn.map((o) => Mt(o, t))) : r.storedIn,
    processedBy: r.processedBy ? St(r.processedBy.map((o) => Mt(o, t))) : r.processedBy,
    flows: r.flows ? St(r.flows.map((o) => n.get(o) ?? o)) : r.flows
  }));
}
function Os(e, t) {
  return e.map((n) => Array.isArray(n.attachedTo) ? { ...n, attachedTo: St(n.attachedTo.map((r) => Mt(r, t))) } : n.attachedTo ? { ...n, attachedTo: Mt(n.attachedTo, t) } : { ...n });
}
function Ns(e, t) {
  return typeof e == "string" ? Mt(e, t) : e && typeof e == "object" && e.type === "node" ? { ...e, id: Mt(e.id, t) } : e;
}
function Ds(e, t) {
  return e.map((n) => ({
    ...n,
    resource: Ns(n.resource, t)
  }));
}
function jr(e, t, n, r, o) {
  const a = St(r.map((p) => p.principal).filter((p) => !!p)), s = r.map((p) => p.layer), d = r.map((p) => p.resolvedZone ?? p.zone), l = r.map((p) => p.provider);
  return {
    id: e,
    label: t ?? e,
    shape: "rectangle",
    kind: n,
    layer: an(s),
    zone: o ?? an(d),
    resolvedZone: o ?? an(d),
    provider: an(l),
    ...a.length === 1 ? { principal: a[0] } : {},
    contains: r.map((p) => p.id),
    abstraction: {
      target: n,
      id: e,
      memberIconRefs: r.map((p) => ({ provider: p.provider, kind: p.kind })).filter((p) => p.provider || p.kind)
    },
    description: `${n === "zone" ? "Zone" : "Subgraph"} abstraction for ${t ?? e}.`
  };
}
function Rs(e, t) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const a of e) {
    const s = Mt(a.from, t), d = Mt(a.to, t);
    if (s === d) continue;
    const l = `${s}	${d}`, p = `${s}__${d}__abstract`;
    o.set(a.id, p);
    const m = n.get(l);
    if (r.set(l, (r.get(l) ?? 0) + 1), !m) {
      n.set(l, {
        ...a,
        id: p,
        from: s,
        to: d,
        pairKey: `${s}->${d}`,
        source: a.source ?? "graph",
        dataIds: a.dataIds ? [...a.dataIds] : void 0,
        networkPath: a.networkPath ? [...a.networkPath] : void 0,
        inferred: a.inferred ? [...a.inferred] : void 0
      });
      continue;
    }
    m.dataIds = St([...m.dataIds ?? [], ...a.dataIds ?? []]), m.networkPath = St([...m.networkPath ?? [], ...a.networkPath ?? []]), m.tags = St([...m.tags ?? [], ...a.tags ?? []]), !m.auth && a.auth && (m.auth = { ...a.auth }), !m.flow && a.flow && (m.flow = a.flow), !m.protocol && a.protocol && (m.protocol = a.protocol), !m.principal && a.principal && (m.principal = a.principal), !m.boundaryCrossing && a.boundaryCrossing && (m.boundaryCrossing = { ...a.boundaryCrossing });
  }
  for (const [a, s] of n) {
    const d = r.get(a) ?? 1;
    d > 1 && (s.description = [s.description, `${d} collapsed edges.`].filter(Boolean).join(" "));
  }
  return { edges: [...n.values()], edgeIds: o };
}
function Gr(e, t, n, r = /* @__PURE__ */ new Set()) {
  if (t.size === 0) return e;
  const o = new Set(t.keys()), a = e.nodes.filter((v) => !o.has(v.id) && !n.some((E) => E.id === v.id)), { edges: s, edgeIds: d } = Rs(e.edges, t), l = e.diagnostics.map((v) => Ut(v, t, d)), p = e.errors.map((v) => Ut(v, t, d)), m = e.warnings.map((v) => Ut(v, t, d)), h = e.suggestions.map((v) => Ut(v, t, d)), g = e.infos.map((v) => Ut(v, t, d));
  return {
    ...e,
    nodes: [...a, ...n],
    edges: s,
    zones: So(e.zones, t, r),
    boundaries: So(e.boundaries, t, r),
    identities: Os(e.identities, t),
    permissions: Ds(e.permissions, t),
    data: Bs(e.data, t, d),
    diagnostics: l,
    errors: p,
    warnings: m,
    suggestions: h,
    infos: g
  };
}
function Fs(e, t = 0, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set()) {
  const o = Math.max(0, Math.floor(t)), a = [...r].some((O) => O.startsWith("subgraph:"));
  if (o === 0 && !a) return e;
  const s = Object.values(e.graph.subgraphs);
  if (s.length === 0) return e;
  const d = Fr(s), l = o - 1, p = s.filter((O) => {
    const H = `subgraph:${O.id}`;
    return !n.has(H) && (r.has(H) || d.get(O.id) === l);
  });
  if (p.length === 0) return e;
  const m = new Set(e.nodes.map((O) => O.id)), h = new Map(e.nodes.map((O) => [O.id, O])), g = $s(s), v = /* @__PURE__ */ new Map(), E = [];
  for (const O of p) {
    const H = [...Wr(O, g, m)];
    if (H.length === 0) continue;
    for (const _ of H)
      v.has(_) || v.set(_, O.id);
    const C = H.map((_) => h.get(_)).filter((_) => !!_);
    E.push(jr(O.id, O.label, "subgraph", C));
  }
  return Gr(e, v, E);
}
function Vr(e, t, n, r = /* @__PURE__ */ new Set()) {
  if (r.has(e.id)) return /* @__PURE__ */ new Set();
  r.add(e.id);
  const o = /* @__PURE__ */ new Set();
  for (const a of e.resolvedContains ?? [])
    a.type === "node" && n.has(a.id) && o.add(a.id);
  for (const a of e.contains ?? [])
    n.has(a) && o.add(a);
  for (const a of t.get(e.id) ?? [])
    for (const s of Vr(a, t, n, r)) o.add(s);
  return r.delete(e.id), o;
}
function Hs(e, t = 0, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set()) {
  const o = Math.max(0, Math.floor(t)), a = [...r].some((O) => O.startsWith("zone:"));
  if (o === 0 && !a || e.zones.length === 0) return e;
  const s = Hr(e.zones), d = o - 1, l = e.zones.filter((O) => {
    const H = `zone:${O.id}`;
    return !n.has(H) && (r.has(H) || s.get(O.id) === d);
  });
  if (l.length === 0) return e;
  const p = new Set(e.nodes.map((O) => O.id)), m = new Map(e.nodes.map((O) => [O.id, O])), h = Ps(e.zones), g = /* @__PURE__ */ new Map(), v = [], E = /* @__PURE__ */ new Set();
  for (const O of l) {
    const H = [...Vr(O, h, p)];
    if (H.length === 0) continue;
    E.add(O.id);
    for (const _ of H)
      g.has(_) || g.set(_, O.id);
    const C = H.map((_) => m.get(_)).filter((_) => !!_);
    v.push(jr(O.id, O.label, "zone", C, O.id));
  }
  return Gr(e, g, v, E);
}
function Ws(e, t = 0, n = "subgraph", r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set()) {
  let a = e;
  const s = [...o].some((l) => l.startsWith("subgraph:")), d = [...o].some((l) => l.startsWith("zone:"));
  return (n === "subgraph" || s) && (a = Fs(a, n === "subgraph" ? t : 0, r, o)), (n === "zone" || d) && (a = Hs(a, n === "zone" ? t : 0, r, o)), a;
}
const Ao = /* @__PURE__ */ new Map([
  ["archmap-layer", 0],
  ["archmap-zone", 1],
  ["archmap-boundary", 2],
  ["archmap-subgraph", 3]
]), js = /* @__PURE__ */ new Map([
  ["archmap-zone", 16],
  ["archmap-boundary", 8],
  ["archmap-subgraph", 0]
]);
function Gs(e, t) {
  const n = js.get(e) ?? 0;
  if (n <= 0) return { ...t };
  const r = Math.max(0, t.x - n), o = Math.max(0, t.y - n);
  return {
    ...t,
    x: r,
    y: o,
    w: t.w + (t.x - r) + n,
    h: t.h + (t.y - o) + n
  };
}
function Vs(e) {
  return e.map((t, n) => ({ group: t, index: n })).sort((t, n) => {
    const r = Ao.get(t.group.boxClass) ?? 10, o = Ao.get(n.group.boxClass) ?? 10;
    return r - o || t.index - n.index;
  }).map(({ group: t }) => ({
    ...t,
    boxes: [...t.boxes].sort((n, r) => (n.depth ?? 0) - (r.depth ?? 0)).map((n) => Gs(t.boxClass, n))
  }));
}
function Eo(e, t) {
  return t ? t.has(e) ? " archmap-emphasis" : " archmap-faded" : "";
}
function vn(e) {
  return { x: e.x + e.w / 2, y: e.y + e.h / 2 };
}
function qs(e, t) {
  const n = vn(e), r = vn(t), o = r.x - n.x, a = r.y - n.y;
  return Math.abs(o) >= Math.abs(a) ? o >= 0 ? { source: "right", target: "left" } : { source: "left", target: "right" } : a >= 0 ? { source: "bottom", target: "top" } : { source: "top", target: "bottom" };
}
function sn(e, t, n) {
  const r = e.x + e.w / 2, o = e.y + e.h / 2, a = e.w / 2, s = e.h / 2, d = (p, m, h) => Math.min(h, Math.max(m, p)), l = (p) => Math.sqrt(Math.max(0, p));
  if (e.shape === "circle") {
    if (t === "left" || t === "right") {
      const h = d(n.y, e.y, e.y + e.h), g = a * l(1 - ((h - o) / s) ** 2);
      return { x: r + (t === "right" ? g : -g), y: h };
    }
    const p = d(n.x, e.x, e.x + e.w), m = s * l(1 - ((p - r) / a) ** 2);
    return { x: p, y: o + (t === "bottom" ? m : -m) };
  }
  if (e.shape === "diamond") {
    if (t === "left" || t === "right") {
      const h = d(n.y, e.y, e.y + e.h), g = a * Math.max(0, 1 - Math.abs(h - o) / s);
      return { x: r + (t === "right" ? g : -g), y: h };
    }
    const p = d(n.x, e.x, e.x + e.w), m = s * Math.max(0, 1 - Math.abs(p - r) / a);
    return { x: p, y: o + (t === "bottom" ? m : -m) };
  }
  if (e.shape === "database") {
    const p = Math.min(10, e.h / 6), m = e.y + p, h = e.y + e.h - p;
    if (t === "left" || t === "right") {
      const O = d(n.y, e.y, e.y + e.h);
      let H = t === "right" ? e.x + e.w : e.x;
      if (O < m) {
        const C = a * l(1 - ((O - m) / p) ** 2);
        H = r + (t === "right" ? C : -C);
      } else if (O > h) {
        const C = a * l(1 - ((O - h) / p) ** 2);
        H = r + (t === "right" ? C : -C);
      }
      return { x: H, y: O };
    }
    const g = d(n.x, e.x, e.x + e.w), v = t === "bottom" ? h : m, E = p * l(1 - ((g - r) / a) ** 2);
    return { x: g, y: v + (t === "bottom" ? E : -E) };
  }
  return t === "left" ? { x: e.x, y: d(n.y, e.y, e.y + e.h) } : t === "right" ? { x: e.x + e.w, y: d(n.y, e.y, e.y + e.h) } : t === "top" ? { x: d(n.x, e.x, e.x + e.w), y: e.y } : { x: d(n.x, e.x, e.x + e.w), y: e.y + e.h };
}
function qr(e, t, n, r) {
  const o = Math.min(10, Math.max(4, Math.min(e.w, e.h) * 0.12)), a = t === "left" || t === "right" ? Math.max(1, e.h - o * 2) : Math.max(1, e.w - o * 2), s = r <= 1 ? 0.5 : n / (r - 1);
  return t === "left" ? sn(e, t, { x: e.x, y: e.y + o + a * s }) : t === "right" ? sn(e, t, { x: e.x + e.w, y: e.y + o + a * s }) : t === "top" ? sn(e, t, { x: e.x + o + a * s, y: e.y }) : sn(e, t, { x: e.x + o + a * s, y: e.y + e.h });
}
function Us(e, t, n, r) {
  const o = n === "left" || n === "right", a = r === "left" || r === "right";
  if (Math.abs(e.x - t.x) < 0.5 || Math.abs(e.y - t.y) < 0.5) return [e, t];
  if (o !== a)
    return o ? [e, { x: t.x, y: e.y }, t] : [e, { x: e.x, y: t.y }, t];
  if (o) {
    const d = (e.x + t.x) / 2;
    return [e, { x: d, y: e.y }, { x: d, y: t.y }, t];
  }
  const s = (e.y + t.y) / 2;
  return [e, { x: e.x, y: s }, { x: t.x, y: s }, t];
}
function Ys(e, t, n, r, o) {
  const a = qr(e, t, n, r), s = o.length * 6.5 + 8, d = 12;
  return t === "left" ? { x: e.x - s / 2 - d, y: a.y, orient: "h" } : t === "right" ? { x: e.x + e.w + s / 2 + d, y: a.y, orient: "h" } : t === "top" ? { x: a.x, y: e.y - d, orient: "h" } : { x: a.x, y: e.y + e.h + d, orient: "h" };
}
function Ks(e, t) {
  const n = [...new Set(t)], r = n.length === 1 ? "1 permission" : `${n.length} permissions`, o = n.map((p, m) => `${m + 1}: ${p}`).join(`
`), a = Math.min(e.w - 14, Math.max(76, r.length * 6.2 + 14)), s = 18, d = e.x + e.w - a - 7, l = e.y + e.h - s - 6;
  return `<g class="archmap-overlay-summary archmap-permission-summary archmap-popup-trigger" role="button" tabindex="0" data-archmap-popup-title="${We(r)}" data-archmap-popup-detail="${We(o)}"><rect x="${d.toFixed(1)}" y="${l.toFixed(1)}" width="${a.toFixed(1)}" height="${s}" rx="4" /><text x="${(d + a / 2).toFixed(1)}" y="${(l + s / 2).toFixed(1)}" text-anchor="middle" dominant-baseline="central">${We(r)}</text></g>`;
}
function qn(e, t, n) {
  return { id: "", x: t - 2, y: n - 12, w: e.length * 6.8 + 8, h: 17 };
}
function Un(e, t) {
  const n = Math.min(e.x + e.w, t.x + t.w) - Math.max(e.x, t.x), r = Math.min(e.y + e.h, t.y + t.h) - Math.max(e.y, t.y);
  return n > 0 && r > 0 ? n * r : 0;
}
function Zs(e, t) {
  return Un(e, t) > 0;
}
function Xs(e, t) {
  return { ...e, x: e.x - t, y: e.y - t, w: e.w + t * 2, h: e.h + t * 2 };
}
function Qs(e, t, n, r) {
  const o = Ha(e), a = Math.max(24, o.h + 10), s = Math.max(32, o.w / 2 + 18), d = n === "h" ? [
    { dx: 0, dy: 0 },
    { dx: 0, dy: a },
    { dx: 0, dy: -a },
    { dx: s, dy: 0 },
    { dx: -s, dy: 0 },
    { dx: s, dy: a },
    { dx: -s, dy: a },
    { dx: s, dy: -a },
    { dx: -s, dy: -a }
  ] : [
    { dx: 0, dy: 0 },
    { dx: 0, dy: a },
    { dx: 0, dy: -a },
    { dx: s, dy: 0 },
    { dx: -s, dy: 0 },
    { dx: s, dy: a },
    { dx: -s, dy: -a },
    { dx: s, dy: -a },
    { dx: -s, dy: a }
  ];
  for (const h of d) {
    const g = t.x + h.dx, v = t.y + h.dy - o.h / 2, E = { id: "", x: g - o.w / 2 - 2, y: v - 2, w: o.w + 4, h: o.h + 4 };
    if (!r.some((O) => Zs(E, O))) return { x: g, y: v, box: E };
  }
  const l = d[d.length - 1], p = t.x + l.dx, m = t.y + l.dy - o.h / 2 + r.length * 22;
  return { x: p, y: m, box: { id: "", x: p - o.w / 2 - 2, y: m - 2, w: o.w + 4, h: o.h + 4 } };
}
function cn(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function Co(e) {
  let t;
  for (let n = 0; n < e.length - 1; n++) {
    const r = e[n], o = e[n + 1], a = Math.abs(o.x - r.x), s = Math.abs(o.y - r.y), d = a + s;
    if (d < 1) continue;
    const l = a >= s ? "h" : "v";
    (!t || d > t.len) && (t = { x: (r.x + o.x) / 2, y: (r.y + o.y) / 2, orient: l, len: d });
  }
  return t;
}
function Js(e, t) {
  const n = Co(e.points), r = Co(t != null && t.length ? t : e.points);
  if (!n || !r) return { at: e.labelAt, orient: e.labelOrient ?? "h" };
  const o = e.labelAt.x - n.x, a = e.labelAt.y - n.y;
  if (r.orient === "h") {
    const m = (Math.sign(a) || -1) * cn(Math.abs(a), 28, 56), h = Math.max(0, r.len / 2 - 12);
    return {
      at: { x: r.x + cn(o, -h, h), y: r.y + m },
      orient: "h"
    };
  }
  const d = (Math.sign(o) || 1) * cn(Math.abs(o), 72, 96), l = Math.max(0, r.len / 2 - 12);
  return {
    at: { x: r.x + d, y: r.y + cn(a, -l, l) },
    orient: "v"
  };
}
function ec(e, t, n) {
  const r = n.x, o = n.y, a = n.x + n.w, s = n.y + n.h;
  return Math.max(e.x, t.x) < r || Math.min(e.x, t.x) > a || Math.max(e.y, t.y) < o || Math.min(e.y, t.y) > s ? !1 : e.x >= r && e.x <= a && e.y >= o && e.y <= s || t.x >= r && t.x <= a && t.y >= o && t.y <= s ? !0 : Math.abs(e.x - t.x) < 0.5 ? e.x >= r && e.x <= a && Math.max(e.y, t.y) >= o && Math.min(e.y, t.y) <= s : Math.abs(e.y - t.y) < 0.5 ? e.y >= o && e.y <= s && Math.max(e.x, t.x) >= r && Math.min(e.x, t.x) <= a : !1;
}
function tc(e) {
  return e.edges.flatMap(
    (t) => t.points.slice(0, -1).map((n, r) => [n, t.points[r + 1]])
  );
}
function nc(e, t, n, r, o) {
  const a = (H, C) => qn(e, H, C), s = a(0, 0).w, d = t.x + 10, l = t.x + Math.max(10, (t.w - s) / 2), p = t.x + Math.max(10, t.w - s - 8), m = t.x + 8, h = Math.max(m, t.x + t.w - s - 4), g = [...new Set([
    d,
    l,
    p,
    t.x + t.w * 0.25,
    t.x + t.w * 0.75 - s
  ].map((H) => Math.max(m, Math.min(h, H))))], v = [];
  for (let H = t.y + 18; H <= t.y + t.h - 8; H += 16) v.push(H);
  v.length === 0 && v.push(t.y + 18);
  const E = v.flatMap((H) => g.map((C) => ({ x: C, y: H })));
  let O = { x: d, y: t.y + 18, score: Number.POSITIVE_INFINITY, box: a(d, t.y + 18) };
  for (const H of E) {
    const C = a(H.x, H.y), _ = n.reduce((le, Se) => le + Un(C, Se), 0), R = r.reduce((le, Se) => le + Un(C, Se), 0), oe = o.filter(([le, Se]) => ec(le, Se, C)).length, P = Math.abs(H.x - d) * 0.15 + Math.abs(H.y - (t.y + 18)), T = _ * 2400 + R * 450 + oe * 900 + P;
    if (T < O.score && (O = { ...H, score: T, box: C }), T === P) break;
  }
  return O;
}
function oc(e, t) {
  if (!(e != null && e.length)) return { drawables: [], permissionLabelsByTarget: /* @__PURE__ */ new Map(), permissionSummaryTargets: /* @__PURE__ */ new Map(), targetSlot: /* @__PURE__ */ new Map() };
  const n = e.filter((v) => {
    var E;
    return (E = v.className) == null ? void 0 : E.includes("archmap-permission-edge");
  }), r = n.length > 0, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  if (r)
    for (const v of n) {
      if (!v.label) continue;
      o.set(v.to, [...o.get(v.to) ?? [], v.label]);
      const E = t.get(v.to);
      E && a.set(v.to, E);
    }
  const s = r ? e.filter((v) => {
    var E;
    return !((E = v.className) != null && E.includes("archmap-permission-edge"));
  }) : e, d = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), p = s.map((v, E) => {
    const O = t.get(v.from), H = t.get(v.to);
    if (!O || !H) return;
    const C = qs(O, H), _ = vn(O), R = vn(H), oe = { edgeIndex: E, face: C.source, sort: R.y * 1e5 + R.x, x: 0, y: 0 }, P = { edgeIndex: E, face: C.target, sort: _.y * 1e5 + _.x, x: 0, y: 0 }, T = `${v.from}|${C.source}`, le = `${v.to}|${C.target}`;
    return (d.get(T) ?? (d.set(T, []), d.get(T))).push(oe), (l.get(le) ?? (l.set(le, []), l.get(le))).push(P), { edge: v, from: O, to: H, source: oe, target: P };
  }), m = (v) => {
    for (const [E, O] of v) {
      const H = t.get(E.slice(0, E.lastIndexOf("|"))), C = E.slice(E.lastIndexOf("|") + 1);
      O.sort((_, R) => _.sort - R.sort || _.edgeIndex - R.edgeIndex), O.forEach((_, R) => {
        const oe = qr(H, C, R, O.length);
        _.x = oe.x, _.y = oe.y;
      });
    }
  };
  m(d), m(l);
  const h = /* @__PURE__ */ new Map();
  for (const [v, E] of l)
    E.forEach((O, H) => h.set(`${O.edgeIndex}|${v}`, { slot: H, count: E.length }));
  return { drawables: p.map((v, E) => v ? { id: v.edge.id, index: E, entry: v, points: Us(v.source, v.target, v.source.face, v.target.face) } : void 0).filter((v) => !!v), permissionLabelsByTarget: o, permissionSummaryTargets: a, targetSlot: h };
}
function rc(e, t, n) {
  return e.drawables.map((r) => {
    var g;
    const { entry: o, index: a } = r, s = t.get(o.edge.id) ?? "", d = o.edge.className ?? "archmap-overlay-edge", l = `${a}|${o.edge.to}|${o.target.face}`, p = e.targetSlot.get(l) ?? { slot: 0, count: 1 }, m = n && ((g = o.edge.className) == null ? void 0 : g.includes("archmap-permission-edge")), h = o.edge.label && !m ? Pr(o.edge.label, Ys(o.to, o.target.face, p.slot, p.count, o.edge.label)) : "";
    return `<g class="${d}" data-id="${We(o.edge.id)}" data-from="${We(o.edge.from)}" data-to="${We(o.edge.to)}">${Er(s, "archmap-arrow-emph")}${Cr(o.source)}${h}</g>`;
  }).join("") + [...e.permissionLabelsByTarget.entries()].map(([r, o]) => {
    var s;
    const a = e.permissionSummaryTargets.get(r) ?? ((s = e.drawables.find((d) => d.entry.to.id === r)) == null ? void 0 : s.entry.to);
    return a ? Ks(a, o) : "";
  }).join("");
}
function Tt(e) {
  const {
    layout: t,
    viewClass: n,
    boxes: r,
    boxClass: o = "archmap-zone",
    emphasizeNodes: a,
    emphasizeEdges: s,
    nodeBadges: d,
    edgeBadges: l,
    overlayEdges: p,
    nodeIcons: m,
    nodeStyles: h,
    edgeStyles: g,
    boxStyles: v,
    nodeExtraClasses: E,
    edgeExtraClasses: O,
    boxExtraClasses: H
  } = e, C = Vs(e.boxGroups ?? (r ? [{ boxes: r, boxClass: o }] : [])), _ = C.flatMap((w) => w.boxes.map((V) => ({ x: V.x + V.w, y: V.y + V.h }))), R = Math.max(t.width, ..._.map((w) => w.x + 24)), oe = Math.max(t.height, ..._.map((w) => w.y + 24)), P = [], T = [
    ...t.nodes.map((w) => ({ id: w.id, x: w.x - 4, y: w.y - 4, w: w.w + 8, h: w.h + 8 })),
    ...t.edges.filter((w) => w.label).map((w) => qn(w.label, w.labelAt.x, w.labelAt.y))
  ], le = tc(t), Se = C.map((w) => {
    const V = w.boxClass === "archmap-boundary" ? "archmap-boundary-label" : w.boxClass === "archmap-subgraph" ? "archmap-subgraph-label" : "archmap-zone-label", X = w.boxClass === "archmap-layer" ? "archmap-layer-label" : V, Ee = w.boxClass === "archmap-boundary" ? "archmap-boundary-box" : w.boxClass === "archmap-layer" ? "archmap-layer-box" : w.boxClass === "archmap-subgraph" ? "archmap-subgraph-box" : "archmap-zone-box";
    return w.boxes.map((_e) => {
      const Pe = _e.label ?? _e.id, be = nc(Pe, _e, P, T, le);
      P.push(be.box);
      const Te = Math.max(0, Math.min(9, Math.floor(_e.depth ?? 0))), Fe = v == null ? void 0 : v.get(_e.id), De = Fe ? ` style="${We(Fe)}"` : "", ke = H == null ? void 0 : H.get(_e.id);
      return `<g class="${w.boxClass} ${w.boxClass}-depth-${Te}${ke ? ` ${ke}` : ""}" data-id="${We(_e.id)}" data-depth="${Te}"${De}><rect class="${Ee}" x="${_e.x}" y="${_e.y}" width="${_e.w}" height="${_e.h}" rx="14" ry="14" /><text class="${X}" x="${be.x}" y="${be.y}">${We(Pe)}</text></g>`;
    }).join("");
  }).join(""), $e = new Map(t.nodes.map((w) => [w.id, w])), S = oc(p, $e), he = (p ?? []).filter((w) => {
    var V;
    return (V = w.className) == null ? void 0 : V.includes("archmap-permission-edge");
  }).length > 8, Be = Lr([...t.edges, ...S.drawables]), Ie = new Map([...Be.entries()].map(([w, V]) => [w, V.d])), B = /* @__PURE__ */ new Map(), D = [];
  for (const w of t.edges) {
    const V = Be.get(w.id), X = w.label || l != null && l.has(w.id) ? Js(w, V == null ? void 0 : V.points) : { at: w.labelAt, orient: w.labelOrient ?? "h" };
    B.set(w.id, X), w.label && D.push(Xs(qn(w.label, X.at.x, X.at.y), 10));
  }
  const W = t.edges.map((w) => {
    const V = (s == null ? void 0 : s.has(w.id)) ?? !1, X = O == null ? void 0 : O.get(w.id), Ee = `archmap-edge${Eo(w.id, s)}${X ? ` ${X}` : ""}`, _e = g == null ? void 0 : g.get(w.id), Pe = _e ? ` style="${We(_e)}"` : "", be = Be.get(w.id), Te = B.get(w.id) ?? { at: w.labelAt, orient: w.labelOrient ?? "h" }, Fe = Er((be == null ? void 0 : be.d) ?? "", V ? "archmap-arrow-emph" : "archmap-arrow"), De = Cr((be == null ? void 0 : be.points[0]) ?? w.points[0]), ke = w.label ? Pr(w.label, Te.at) : "", Le = l == null ? void 0 : l.get(w.id), Ve = Le ? Qs(Le, Te.at, Te.orient, D) : void 0;
    Ve && D.push(Ve.box);
    const Ue = Le && Ve ? Wa(Le, Ve) : "";
    return `<g class="${Ee}" data-id="${We(w.id)}" data-from="${We(w.from)}" data-to="${We(w.to)}"${Pe}>${Fe}${De}${ke}${Ue}</g>`;
  }).join(""), Z = rc(S, Ie, he), k = t.nodes.map((w) => {
    const V = m == null ? void 0 : m.get(w.id), X = [Eo(w.id, a).trim(), E == null ? void 0 : E.get(w.id)].filter(Boolean).join(" "), Ee = La(w, X, V, h == null ? void 0 : h.get(w.id)), _e = d == null ? void 0 : d.get(w.id);
    return _e ? Ee + Da(w, _e) : Ee;
  }).join(""), A = m ? [...new Map([...m.values()].flatMap((w) => Array.isArray(w) ? w : [w]).map((w) => [w.key, w])).values()].map(
    (w) => `<symbol id="${Qn(w.key)}" viewBox="${w.icon.viewBox}">${w.icon.body}</symbol>`
  ).join("") : "";
  return `<svg class="archmap archmap-view-${n}" viewBox="0 0 ${R.toFixed(0)} ${oe.toFixed(0)}" width="${R.toFixed(0)}" height="${oe.toFixed(0)}" xmlns="http://www.w3.org/2000/svg"><defs>${Va}${A}</defs><style>${qa}</style><g class="archmap-boxes">${Se}</g><g class="archmap-edges">${W}</g><g class="archmap-overlay-edges">${Z}</g><g class="archmap-nodes">${k}</g></svg>`;
}
const Io = [
  { stroke: "#4f7fc8", fill: "#eef5ff", text: "#244b86" },
  { stroke: "#d17732", fill: "#fff4e8", text: "#7a3f12" },
  { stroke: "#3b946f", fill: "#edf8f3", text: "#1f5c43" },
  { stroke: "#8b6fc7", fill: "#f5f0ff", text: "#5a3e92" },
  { stroke: "#3b9da0", fill: "#ecfbfb", text: "#1e6668" },
  { stroke: "#c45f87", fill: "#fff0f6", text: "#823456" },
  { stroke: "#9b7a2c", fill: "#fff8df", text: "#604813" },
  { stroke: "#5d7c8f", fill: "#eef6fa", text: "#365568" }
];
function ic(e) {
  const t = new Set(e.zones.map((r) => r.id)), n = /* @__PURE__ */ new Map();
  for (const r of e.nodes) {
    const o = r.resolvedZone === "unknown" ? void 0 : r.resolvedZone ?? r.zone;
    o && t.has(o) && n.set(r.id, o);
  }
  return n;
}
function ac(e) {
  return new Map(e.zones.map((t, n) => [t.id, Io[n % Io.length]]));
}
function Ur(e, t) {
  const n = ic(e), r = ac(e), o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  for (const d of t.nodes) {
    const l = n.get(d.id), p = l ? r.get(l) : void 0;
    p && o.set(d.id, [
      `--archmap-node-fill:${p.fill}`,
      `--archmap-node-stroke:${p.stroke}`,
      `--archmap-node-label:${p.text}`
    ].join(";"));
  }
  for (const d of t.edges) {
    const l = n.get(d.from), p = l ? r.get(l) : void 0;
    p && a.set(d.id, [
      `--archmap-edge-stroke:${p.stroke}`,
      `--archmap-edge-label:${p.text}`
    ].join(";"));
  }
  for (const d of t.zones) {
    const l = r.get(d.id);
    l && s.set(d.id, [
      `--archmap-zone-fill:${l.fill}`,
      `--archmap-zone-stroke:${l.stroke}`,
      `--archmap-zone-label:${l.text}`
    ].join(";"));
  }
  return { nodeStyles: o, edgeStyles: a, boxStyles: s };
}
const sc = {
  applications: "Applications",
  application_framework: "Application Framework",
  libraries: "Libraries (user space)",
  linux_kernel: "Linux Kernel",
  baseband: "Baseband"
}, cc = {
  client: "Client",
  edge: "Edge",
  runtime: "Runtime",
  data: "Data",
  messaging: "Messaging",
  identity: "Identity",
  network: "Network",
  operations: "Operations",
  external: "External"
};
function lc(e) {
  if (e.androidComponent === "application" || e.androidComponent === "activity") return "applications";
  if (e.androidLayer === "framework_api" || e.androidLayer === "framework_service" || e.androidLayer === "system_service" || e.androidLayer === "ipc")
    return "application_framework";
  if (e.androidLayer === "hal" || e.androidLayer === "native_library" || e.androidLayer === "vendor_library") return "libraries";
  if (e.androidLayer === "kernel_driver" || e.provider === "linux") return "linux_kernel";
  if (e.androidLayer === "hardware" || e.androidLayer === "hardware_controller" || e.provider === "device") return "baseband";
  if (e.provider === "android" && e.layer === "client") return "applications";
}
function dc(e) {
  return lc(e) ?? e.layer ?? "unknown";
}
function Yr(e) {
  const t = new Map(e.model.nodes.map((r) => [r.id, r])), n = /* @__PURE__ */ new Map();
  for (const r of e.layout.nodes) {
    const o = t.get(r.id), a = o ? dc(o) : "unknown";
    n.set(a, [...n.get(a) ?? [], r]);
  }
  return [...n.entries()].map(([r, o], a) => {
    const s = Math.min(...o.map((l) => l.y)), d = Math.max(...o.map((l) => l.y + l.h));
    return {
      id: r,
      label: sc[r] ?? cc[r] ?? r,
      depth: a,
      x: 20,
      y: s - 34,
      w: Math.max(80, e.layout.width - 40),
      h: d - s + 68
    };
  });
}
function pc(e) {
  const t = Ur(e.model, e.layout);
  return Tt({
    layout: e.layout,
    viewClass: "overview",
    nodeIcons: Pt(e.model),
    ...t
  });
}
function uc(e) {
  return Tt({
    layout: e.layout,
    viewClass: "layer",
    boxGroups: [{ boxes: Yr(e), boxClass: "archmap-layer" }],
    nodeIcons: Pt(e.model)
  });
}
function fc(e) {
  const { model: t, layout: n } = e, r = new Map(t.nodes.map((a) => [a.id, a.zone])), o = /* @__PURE__ */ new Set();
  for (const a of n.edges) {
    const s = r.get(a.from), d = r.get(a.to);
    s !== void 0 && d !== void 0 && s !== d && o.add(a.id);
  }
  return Tt({
    layout: n,
    viewClass: "zone",
    boxes: n.zones,
    boxClass: "archmap-zone",
    emphasizeEdges: o,
    nodeIcons: Pt(t)
  });
}
const Kt = /* @__PURE__ */ new Set(["subgraph", "zone", "auth", "dataflow", "boundary", "permission", "validation", "timeline"]), hc = /* @__PURE__ */ new Set([
  "identity_provider",
  "oauth_provider",
  "auth_service",
  "user",
  "external_user",
  "service_account"
]), gc = /* @__PURE__ */ new Set(["auth", "token_issue", "token_validate"]), mc = /* @__PURE__ */ new Set([
  "database",
  "relational_database",
  "nosql_database",
  "object_storage",
  "file_storage",
  "cache",
  "data_warehouse",
  "legacy_database",
  "queue",
  "topic",
  "event_bus"
]), yc = /* @__PURE__ */ new Set([
  "data_access",
  "data_write",
  "data_read",
  "replication",
  "sync",
  "event_publish",
  "event_subscribe",
  "message_send",
  "message_receive",
  "batch"
]);
function bc(e) {
  return e !== void 0 && !e.assertedFalse;
}
function Lo(e, t) {
  for (const n of t) e.add(n);
}
const ln = {
  data: 20,
  permission: 40,
  validation: 50,
  timeline: 60
};
function dn(e, t, n, r, o) {
  (t.get(n) ?? -1) > o || (t.set(n, o), e.set(n, r));
}
function $o(e) {
  if (typeof e.resource == "string") return e.resource;
  if (e.resource && typeof e.resource == "object" && e.resource.type === "node") return e.resource.id;
}
function xc(e) {
  return Array.isArray(e) ? e : e ? [e] : [];
}
function zo(e) {
  return e.role ?? e.action ?? e.effect ?? "permission";
}
function pn(e, t, n = 2) {
  const r = [...new Set(e.filter((o) => !!o))];
  return r.length === 0 ? t : r.length <= n ? r.join(", ") : `${r.slice(0, n).join(", ")} +${r.length - n}`;
}
function un(e, t, n) {
  return n ? `${e}${t}
${n}` : `${e}${t}`;
}
function vc(e) {
  return e.some((t) => t.level === "error" || t.severity === "error") ? "error" : e.some((t) => (t.level ?? t.severity) === "warning") ? "warning" : e.some((t) => t.level === "suggestion") ? "suggestion" : "info";
}
function wc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    t.set(n.parent, [...t.get(n.parent) ?? [], n]);
  return t;
}
function _c(e) {
  const t = new Map(e.map((o) => [o.id, o])), n = /* @__PURE__ */ new Map(), r = (o, a = /* @__PURE__ */ new Set()) => {
    if (n.has(o.id)) return n.get(o.id);
    if (!o.parent || a.has(o.id) || !t.has(o.parent))
      return n.set(o.id, 0), 0;
    a.add(o.id);
    const s = r(t.get(o.parent), a) + 1;
    return a.delete(o.id), n.set(o.id, s), s;
  };
  for (const o of e) r(o);
  return n;
}
function Kr(e, t, n, r = /* @__PURE__ */ new Set()) {
  if (r.has(e.id)) return /* @__PURE__ */ new Set();
  r.add(e.id);
  const o = new Set(e.members.filter((a) => n.has(a)));
  for (const a of t.get(e.id) ?? [])
    for (const s of Kr(a, t, n, r)) o.add(s);
  return r.delete(e.id), o;
}
function kc(e, t) {
  const n = Object.values(e.graph.subgraphs);
  if (n.length === 0) return [];
  const r = new Map(t.nodes.map((p) => [p.id, p])), o = new Set(t.nodes.map((p) => p.id)), a = wc(n), s = _c(n), d = 20, l = 34;
  return n.map((p) => {
    const m = [...Kr(p, a, o)].map((O) => r.get(O)).filter((O) => !!O);
    if (m.length === 0) return;
    const h = Math.min(...m.map((O) => O.x)), g = Math.min(...m.map((O) => O.y)), v = Math.max(...m.map((O) => O.x + O.w)), E = Math.max(...m.map((O) => O.y + O.h));
    return {
      id: p.id,
      label: p.label ?? p.id,
      depth: s.get(p.id) ?? 0,
      x: h - d,
      y: g - l,
      w: v - h + d * 2,
      h: E - g + l + d
    };
  }).filter((p) => !!p).sort((p, m) => (p.depth ?? 0) - (m.depth ?? 0));
}
function Jt(e, t, n, r) {
  var C, _, R, oe, P, T, le, Se, $e, S, he, Be, Ie;
  const o = n.filter((B) => Kt.has(B)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = [], h = [], g = new Set(e.nodes.map((B) => B.id)), v = new Map(e.edges.map((B) => [B.id, B])), E = /* @__PURE__ */ new Map();
  for (const B of e.edges) {
    const D = B.from < B.to ? `${B.from}	${B.to}` : `${B.to}	${B.from}`;
    E.set(D, [...E.get(D) ?? [], B.id]);
  }
  const O = /* @__PURE__ */ new Map();
  for (const B of e.nodes)
    B.principal && O.set(B.principal, [...O.get(B.principal) ?? [], B.id]);
  const H = new Map(e.identities.map((B) => [B.id, xc(B.attachedTo)]));
  if (o.includes("subgraph") && h.push({ boxes: kc(e, t), boxClass: "archmap-subgraph" }), o.includes("zone") && h.push({ boxes: t.zones, boxClass: "archmap-zone" }), o.includes("boundary")) {
    h.push({ boxes: t.boundaries, boxClass: "archmap-boundary" });
    const B = new Map(e.nodes.map((D) => [D.id, D.resolvedZone === "unknown" ? void 0 : D.resolvedZone ?? D.zone]));
    for (const D of t.edges) {
      const W = v.get(D.id), Z = B.get(D.from), k = B.get(D.to), A = Z !== void 0 && k !== void 0 && Z !== k;
      if (bc(W == null ? void 0 : W.boundaryCrossing) || A) {
        s.add(D.id), a.add(D.from), a.add(D.to);
        const w = ((C = W == null ? void 0 : W.boundaryCrossing) == null ? void 0 : C.crosses) ?? [], V = w.length ? pn(w, "boundary", 1) : Z && k ? `${Z} -> ${k}` : "boundary", X = [
          `edge: ${D.from} -> ${D.to}`,
          w.length ? `boundaries: ${w.join(", ")}` : void 0,
          Z && k && Z !== k ? `zones: ${Z} -> ${k}` : void 0
        ].filter(Boolean).join(`
`);
        l.set(D.id, [{ kind: "boundary-summary", label: V, title: X }]);
      }
    }
  }
  if (o.includes("dataflow")) {
    const B = new Map(e.data.map((W) => [W.id, W])), D = /* @__PURE__ */ new Map();
    for (const W of e.edges)
      for (const Z of W.dataIds ?? []) {
        const k = D.get(W.id) ?? /* @__PURE__ */ new Set();
        k.add(Z), D.set(W.id, k);
      }
    for (const W of e.data)
      for (const Z of W.flows ?? []) {
        const k = D.get(Z) ?? /* @__PURE__ */ new Set();
        k.add(W.id), D.set(Z, k);
      }
    for (const W of e.nodes)
      W.kind && mc.has(W.kind) && a.add(W.id);
    for (const W of e.edges) {
      const Z = [...D.get(W.id) ?? /* @__PURE__ */ new Set()];
      if (W.flow && yc.has(W.flow) || Z.length > 0) {
        s.add(W.id), a.add(W.from), a.add(W.to);
        const k = Z.map((X) => B.get(X)).filter(Boolean), A = k.map((X) => X == null ? void 0 : X.classification), w = [
          pn(Z, W.flow ?? "data"),
          pn(A, "", 1)
        ].filter(Boolean), V = [
          W.flow ? `flow: ${W.flow}` : void 0,
          W.protocol ? `protocol: ${W.protocol}` : void 0,
          k.length ? `data: ${k.map((X) => (X == null ? void 0 : X.label) ?? (X == null ? void 0 : X.id)).join(", ")}` : void 0,
          A.some(Boolean) ? `classification: ${pn(A, "", 4)}` : void 0
        ].filter(Boolean).join(`
`);
        l.set(W.id, [{ kind: "data-summary", label: w[0] ?? W.flow ?? "data", title: V }]);
      }
    }
    for (const W of e.data) {
      for (const Z of W.storedIn ?? []) {
        a.add(Z);
        const k = W.classification ?? W.label ?? W.id, A = [
          `data: ${W.label ?? W.id}`,
          W.classification ? `classification: ${W.classification}` : void 0,
          W.retention ? `retention: ${W.retention}` : void 0
        ].filter(Boolean).join(`
`);
        dn(d, p, Z, un("data:", k, A), ln.data);
      }
      for (const Z of W.processedBy ?? []) a.add(Z);
      for (const Z of W.flows ?? []) {
        const k = v.get(Z);
        k && (s.add(Z), a.add(k.from), a.add(k.to));
      }
    }
  }
  if (o.includes("auth")) {
    for (const B of e.nodes)
      B.kind && hc.has(B.kind) && a.add(B.id);
    for (const B of e.edges) {
      const D = !!((_ = B.auth) != null && _.token) || !!((R = B.auth) != null && R.method), W = B.flow ? gc.has(B.flow) : !1;
      if (!D && !W) continue;
      s.add(B.id), a.add(B.from), a.add(B.to), (oe = B.auth) != null && oe.issuer && g.has(B.auth.issuer) && a.add(B.auth.issuer), (P = B.auth) != null && P.validatedBy && g.has(B.auth.validatedBy) && a.add(B.auth.validatedBy), (T = B.auth) != null && T.recipient && g.has(B.auth.recipient) && a.add(B.auth.recipient);
      const Z = [
        (le = B.auth) != null && le.token ? `token: ${B.auth.token}` : void 0,
        (Se = B.auth) != null && Se.method ? `method: ${B.auth.method}` : void 0,
        ($e = B.auth) != null && $e.issuer ? `issuer: ${B.auth.issuer}` : void 0,
        (S = B.auth) != null && S.validatedBy ? `validator: ${B.auth.validatedBy}` : void 0,
        (he = B.auth) != null && he.recipient ? `recipient: ${B.auth.recipient}` : void 0
      ].filter(Boolean).join(`
`), k = ((Be = B.auth) == null ? void 0 : Be.token) ?? ((Ie = B.auth) == null ? void 0 : Ie.method) ?? "auth";
      Z && l.set(B.id, [{ kind: "auth-summary", label: k, title: Z }]);
    }
  }
  if (o.includes("permission")) {
    const B = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map();
    for (const W of e.permissions) {
      const Z = $o(W);
      Z && g.has(Z) && (B.set(Z, (B.get(Z) ?? 0) + 1), D.set(Z, [...D.get(Z) ?? [], zo(W)]));
    }
    for (const [W, Z] of D) {
      const k = Z.length, A = Z.map((w, V) => `${V + 1}. ${w}`).join(`
`);
      dn(
        d,
        p,
        W,
        un("permission:", k === 1 ? "1 permission" : `${k} permissions`, A),
        ln.permission
      );
    }
    for (const W of e.permissions) {
      const Z = $o(W), k = [
        ...O.get(W.principal) ?? [],
        ...H.get(W.principal) ?? []
      ].filter((A, w, V) => g.has(A) && V.indexOf(A) === w);
      if (Lo(a, k), Z && g.has(Z)) {
        a.add(Z);
        const A = zo(W);
        for (const w of k) {
          if (w === Z) continue;
          const V = w < Z ? `${w}	${Z}` : `${Z}	${w}`, X = E.get(V);
          if (X != null && X.length) {
            Lo(s, X);
            const Ee = [
              `principal: ${W.principal}`,
              `resource: ${Z}`,
              W.action ? `action: ${W.action}` : void 0,
              W.effect ? `effect: ${W.effect}` : void 0,
              W.role ? `role: ${W.role}` : void 0
            ].filter(Boolean).join(`
`);
            for (const _e of X)
              l.set(_e, [{ kind: "permission-summary", label: A, title: Ee }]);
            continue;
          }
          m.push({
            id: `permission:${W.id}:${w}->${Z}`,
            from: w,
            to: Z,
            label: A,
            className: "archmap-overlay-edge archmap-permission-edge"
          });
        }
      }
    }
  }
  if (o.includes("validation")) {
    const B = Hi(e.diagnostics.length ? e.diagnostics : [...e.errors, ...e.warnings], r), D = /* @__PURE__ */ new Map();
    for (const W of B) {
      const Z = W.target ?? (W.ref ? { type: W.ref.kind, id: W.ref.id } : void 0);
      if (!Z) continue;
      const k = `${Z.type}:${Z.id}`;
      D.set(k, [...D.get(k) ?? [], W]), Z.type === "node" ? a.add(Z.id) : Z.type === "edge" && s.add(Z.id);
    }
    for (const [W, Z] of D) {
      const [k, A] = W.split(":"), w = Z.filter((be) => be.level === "error" || be.severity === "error").length, V = Z.filter((be) => (be.level ?? be.severity) === "warning").length, X = Z.filter((be) => be.level === "suggestion").length, Ee = vc(Z), _e = w ? `${w} error${w > 1 ? "s" : ""}` : V ? `${V} warning${V > 1 ? "s" : ""}` : X ? `${X} suggestion${X > 1 ? "s" : ""}` : `${Z.length} info`, Pe = Z.map((be) => `${be.code}: ${be.message}`).join(`
`);
      k === "node" ? dn(d, p, A, un(`validation:${Ee}:`, _e, Pe), ln.validation) : k === "edge" && l.set(A, [{ kind: "validation-summary", label: _e, title: Pe, level: Ee }]);
    }
  }
  if (o.includes("timeline") && (r != null && r.phase) && e.timeline) {
    const B = or(e, r.phase);
    if (B) {
      const D = Zn(e.timeline), W = B.phaseIndex, Z = e.timeline.phases, k = (w) => {
        var V, X;
        return ((V = Z[w]) == null ? void 0 : V.label) ?? ((X = Z[w]) == null ? void 0 : X.id) ?? "";
      }, A = (w) => {
        const V = [];
        return w.added && V.push(`added: ${w.added}`), w.removed && V.push(`removed: ${w.removed}`), V.join(" / ");
      };
      for (const w of e.nodes) {
        if (!w.lifecycle) continue;
        const V = wt(w.lifecycle, D), X = [];
        V.addedIndex === W && V.addedIndex > 0 && X.push(`+ ${k(W)}`), Number.isFinite(V.removedIndex) && V.removedIndex === W + 1 && X.push(`- ${k(V.removedIndex)}`);
        const Ee = B.nodeStates.get(w.id);
        Ee && X.push(Ee), X.length !== 0 && (a.add(w.id), dn(d, p, w.id, un("", X.join(" · "), A(w.lifecycle)), ln.timeline));
      }
      for (const w of e.edges) {
        if (!w.lifecycle) continue;
        const V = wt(w.lifecycle, D);
        (V.addedIndex === W && V.addedIndex > 0 || Number.isFinite(V.removedIndex) && V.removedIndex === W + 1 || B.edgeStates.has(w.id)) && !B.absentEdges.has(w.id) && s.add(w.id);
      }
    }
  }
  return {
    emphasizeNodes: a.size ? a : void 0,
    emphasizeEdges: s.size ? s : void 0,
    nodeBadges: d.size ? d : void 0,
    edgeBadges: l.size ? l : void 0,
    overlayEdges: m.length ? m : void 0,
    boxGroups: h.length ? h : void 0
  };
}
function Mc(e) {
  const { model: t, layout: n } = e, r = Jt(t, n, ["auth"]);
  return Tt({
    layout: n,
    viewClass: "auth",
    boxes: n.zones,
    boxClass: "archmap-zone",
    emphasizeNodes: r.emphasizeNodes,
    emphasizeEdges: r.emphasizeEdges,
    nodeBadges: r.nodeBadges,
    edgeBadges: r.edgeBadges,
    nodeIcons: Pt(t)
  });
}
function Sc(e) {
  const { model: t, layout: n } = e, r = Jt(t, n, ["dataflow"]);
  return Tt({
    layout: n,
    viewClass: "dataflow",
    boxes: n.zones,
    boxClass: "archmap-zone",
    emphasizeNodes: r.emphasizeNodes,
    emphasizeEdges: r.emphasizeEdges,
    nodeBadges: r.nodeBadges,
    edgeBadges: r.edgeBadges,
    nodeIcons: Pt(t)
  });
}
function Ac(e) {
  const { model: t, layout: n } = e, r = Jt(t, n, ["boundary"]);
  return Tt({
    layout: n,
    viewClass: "boundary",
    boxes: n.boundaries,
    boxClass: "archmap-boundary",
    emphasizeNodes: r.emphasizeNodes,
    emphasizeEdges: r.emphasizeEdges,
    nodeIcons: Pt(t)
  });
}
function Ec(e) {
  const { model: t, layout: n } = e, r = Jt(t, n, ["validation"]);
  return Tt({
    layout: n,
    viewClass: "validation",
    boxes: n.zones,
    boxClass: "archmap-zone",
    // Only constrain channels that actually have flagged elements, so a clean
    // model isn't entirely faded.
    emphasizeNodes: r.emphasizeNodes,
    emphasizeEdges: r.emphasizeEdges,
    nodeBadges: r.nodeBadges,
    edgeBadges: r.edgeBadges,
    nodeIcons: Pt(t)
  });
}
const Cc = /* @__PURE__ */ new Set([
  "screen",
  "page",
  "modal",
  "webview",
  "form",
  "external_page",
  "error_screen",
  "completion_screen"
]);
function Yn(e) {
  return !!e.image || e.kind !== void 0 && Cc.has(e.kind);
}
function Po(e) {
  var r, o;
  const t = e.trim();
  if (t === "") return !1;
  const n = (o = (r = /^([a-z][a-z0-9+.-]*):/i.exec(t)) == null ? void 0 : r[1]) == null ? void 0 : o.toLowerCase();
  return !n || n === "http" || n === "https" || n === "blob";
}
function xt(e, t) {
  const n = document.createElement("button");
  return n.type = "button", n.className = t, n.textContent = e, n;
}
function To(e) {
  return e.label || e.trigger || e.flow || `${e.from} -> ${e.to}`;
}
const Ic = "#4f6f9d", Bo = [
  "#2563eb",
  "#16a34a",
  "#dc2626",
  "#d97706",
  "#7c3aed",
  "#0891b2",
  "#be123c",
  "#4f46e5"
];
function Lc(e) {
  const t = `${e.flow ?? ""} ${e.trigger ?? ""}`.toLowerCase();
  if (/\berror\b|failure|fail/.test(t)) return "#dc2626";
  if (/\bsuccess\b|complete/.test(t)) return "#16a34a";
  if (/\bback\b|close/.test(t)) return "#64748b";
  if (/\bredirect\b|external/.test(t)) return "#d97706";
  if (/\bsubmit\b/.test(t)) return "#2563eb";
}
function $c(e, t, n) {
  if (e.boundaryCrossing) return "#d97706";
  const r = Lc(e);
  return r || (n <= 1 ? Ic : Bo[t % Bo.length]);
}
function zc(e) {
  return `archmap-prototype-arrow-${e.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}
function wn(e, t) {
  return t ? e.scenarios.find((n) => n.id === t) : void 0;
}
function Zr(e) {
  const t = new Map(e.edges.map((r) => [r.id, r])), n = /* @__PURE__ */ new Map();
  for (const r of e.edges) {
    const o = r.pairKey ?? `${r.from}->${r.to}`;
    n.set(o, [...n.get(o) ?? [], r]);
  }
  return (r) => {
    var o;
    return t.get(r) ?? (((o = n.get(r)) == null ? void 0 : o.length) === 1 ? n.get(r)[0] : void 0);
  };
}
function Bn(e, t) {
  var l, p, m, h;
  const n = wn(e, t);
  if (n != null && n.start) return n.start;
  const r = typeof ((l = e.view) == null ? void 0 : l.default) == "object" ? e.view.default : void 0, o = wn(e, (p = r == null ? void 0 : r.prototype) == null ? void 0 : p.scenario);
  if (o != null && o.start) return o.start;
  const a = e.scenarios[0];
  if (a != null && a.start) return a.start;
  const s = new Set(e.edges.map((g) => g.to)), d = e.nodes.find((g) => Yn(g) && !s.has(g.id));
  return d ? d.id : ((m = e.nodes.find(Yn)) == null ? void 0 : m.id) ?? ((h = e.nodes[0]) == null ? void 0 : h.id);
}
function Pc(e, t, n, r) {
  const o = new Set(n.map((a) => a.id));
  return e.diagnostics.filter((a) => {
    var s, d, l;
    return !!(((s = a.target) == null ? void 0 : s.type) === "node" && a.target.id === t || ((d = a.target) == null ? void 0 : d.type) === "edge" && o.has(a.target.id) || ((l = a.target) == null ? void 0 : l.type) === "view" && r && a.target.id === r);
  });
}
function Tc(e, t) {
  const n = new Set(t.flatMap((r) => r.dataIds ?? []));
  return e.data.filter((r) => n.has(r.id));
}
function Ft(e, t, n) {
  e.dispatchEvent(new CustomEvent(t, { detail: n, bubbles: !0 }));
}
function On(e, t) {
  Ft(e, "archmap:prototype-render-state", { state: t });
}
function Bc(e) {
  const t = e.nodes.filter(Yn);
  return t.length > 0 ? t : e.nodes;
}
function Oc(e, t) {
  const n = /* @__PURE__ */ new Map();
  if (t) {
    n.set(t.start, 0);
    const r = Zr(e);
    t.steps.forEach((o, a) => {
      const s = r(o);
      s && n.set(s.to, a + 1);
    });
  }
  return e.nodes.forEach((r, o) => {
    n.has(r.id) || n.set(r.id, o + 1e3);
  }), n;
}
function Nc(e, t) {
  const n = Bc(e), r = new Set(n.map((T) => T.id)), o = e.edges.filter((T) => r.has(T.from) && r.has(T.to)), a = /* @__PURE__ */ new Map();
  for (const T of o) {
    const le = a.get(T.from);
    le ? le.push(T) : a.set(T.from, [T]);
  }
  const s = new Set(o.map((T) => T.to)), d = t != null && t.start && r.has(t.start) ? [t.start] : n.filter((T) => !s.has(T.id)).map((T) => T.id);
  d.length === 0 && n[0] && d.push(n[0].id);
  const l = /* @__PURE__ */ new Map(), p = [...d];
  for (const T of d) l.set(T, 0);
  for (; p.length > 0; ) {
    const T = p.shift(), le = (l.get(T) ?? 0) + 1;
    for (const Se of a.get(T) ?? []) {
      const $e = l.get(Se.to);
      ($e === void 0 || le < $e) && (l.set(Se.to, le), p.push(Se.to));
    }
  }
  for (const T of n)
    l.has(T.id) || l.set(T.id, Math.max(0, l.size));
  const m = Oc(e, t), h = /* @__PURE__ */ new Map();
  for (const T of n) {
    const le = l.get(T.id) ?? 0;
    h.set(le, [...h.get(le) ?? [], T]);
  }
  const g = 210, v = 260, E = 180, O = 72, H = 120, C = [], _ = [...h.keys()].sort((T, le) => T - le), R = /* @__PURE__ */ new Map();
  for (const T of _)
    [...h.get(T) ?? []].sort((Se, $e) => {
      const S = (he) => {
        const Be = o.filter((Ie) => Ie.to === he.id).map((Ie) => R.get(Ie.from)).filter((Ie) => Ie !== void 0).sort((Ie, B) => Ie - B);
        return Be.length ? Be[Math.floor(Be.length / 2)] : Number.POSITIVE_INFINITY;
      };
      return S(Se) - S($e) || (m.get(Se.id) ?? 0) - (m.get($e.id) ?? 0) || Se.label.localeCompare($e.label);
    }).forEach((Se, $e) => {
      R.set(Se.id, $e), C.push({
        node: Se,
        x: H + T * (g + E),
        y: H + $e * (v + O),
        w: g,
        h: v,
        depth: T,
        row: $e
      });
    });
  const oe = Math.max(0, ..._), P = Math.max(1, ...[...h.values()].map((T) => T.length));
  return {
    nodes: C,
    width: H * 2 + (oe + 1) * g + oe * E,
    height: H * 2 + P * v + (P - 1) * O
  };
}
function Rt(e) {
  return document.createElementNS("http://www.w3.org/2000/svg", e);
}
function Yt(e, t) {
  for (const [n, r] of Object.entries(t)) e.setAttribute(n, String(r));
}
function Dc(e, t) {
  const n = e.x + e.w / 2, r = e.y + e.h / 2, o = t.x + t.w / 2, a = t.y + t.h / 2, s = o - n, d = a - r;
  return e.depth !== t.depth ? e.depth < t.depth ? { sourceSide: "right", targetSide: "left" } : { sourceSide: "left", targetSide: "right" } : Math.abs(s) >= Math.abs(d) ? s >= 0 ? { sourceSide: "right", targetSide: "left" } : { sourceSide: "left", targetSide: "right" } : d >= 0 ? { sourceSide: "bottom", targetSide: "top" } : { sourceSide: "top", targetSide: "bottom" };
}
function Oo(e, t, n, r) {
  const o = r <= 1 ? 0.5 : (n + 1) / (r + 1);
  return t === "left" || t === "right" ? {
    x: t === "left" ? e.x : e.x + e.w,
    y: e.y + e.h * o
  } : {
    x: e.x + e.w * o,
    y: t === "top" ? e.y : e.y + e.h
  };
}
function fn(e, t) {
  return `${e}:${t}`;
}
function No(e, t) {
  const n = e.edge.from === t ? e.to : e.from;
  return n.y * 1e5 + n.x;
}
function Rc(e) {
  const t = e.sourceSide === "left" || e.sourceSide === "right", n = e.targetSide === "left" || e.targetSide === "right";
  if (t && n) {
    const r = Math.min(e.from.depth, e.to.depth), o = Math.max(e.from.depth, e.to.depth);
    return `x:${e.from.depth <= e.to.depth ? "forward" : "back"}:${r}:${o}`;
  }
  if (!t && !n) {
    const r = Math.min(e.from.row, e.to.row), o = Math.max(e.from.row, e.to.row);
    return `y:${e.from.row <= e.to.row ? "down" : "up"}:${r}:${o}:${e.from.depth}`;
  }
  return `mixed:${e.edge.id}:${e.from.node.id}:${e.to.node.id}`;
}
function _n(e) {
  return e === "left" ? { x: -1, y: 0 } : e === "right" ? { x: 1, y: 0 } : e === "top" ? { x: 0, y: -1 } : { x: 0, y: 1 };
}
function vt(e, t) {
  const n = e[e.length - 1];
  n && Math.abs(n.x - t.x) < 0.5 && Math.abs(n.y - t.y) < 0.5 || e.push(t);
}
function Xr(e) {
  const t = [];
  for (const n of e) vt(t, n);
  return t.filter((n, r) => {
    if (r === 0 || r === t.length - 1) return !0;
    const o = t[r - 1], a = t[r + 1], s = Math.abs(o.x - n.x) < 0.5 && Math.abs(n.x - a.x) < 0.5, d = Math.abs(o.y - n.y) < 0.5 && Math.abs(n.y - a.y) < 0.5;
    return !(s || d);
  });
}
function Fc(e, t, n, r = 10) {
  const o = n.x - r, a = n.y - r, s = n.x + n.w + r, d = n.y + n.h + r;
  return Math.max(e.x, t.x) <= o || Math.min(e.x, t.x) >= s || Math.max(e.y, t.y) <= a || Math.min(e.y, t.y) >= d ? !1 : Math.abs(e.x - t.x) < 0.5 ? e.x > o && e.x < s && Math.max(e.y, t.y) > a && Math.min(e.y, t.y) < d : Math.abs(e.y - t.y) < 0.5 ? e.y > a && e.y < d && Math.max(e.x, t.x) > o && Math.min(e.x, t.x) < s : !1;
}
function Nn(e, t, n, r) {
  const o = r.filter((s) => s.node.id !== t.node.id && s.node.id !== n.node.id);
  let a = 0;
  for (let s = 0; s < e.length - 1; s++)
    for (const d of o)
      Fc(e[s], e[s + 1], d) && a++;
  return a;
}
function Do(e) {
  let t = 0;
  for (let n = 0; n < e.length - 1; n++)
    t += Math.abs(e[n].x - e[n + 1].x) + Math.abs(e[n].y - e[n + 1].y);
  return t;
}
function Hc(e, t, n, r, o) {
  const l = _n(n), p = _n(r), m = { x: e.x + l.x * 42, y: e.y + l.y * 42 }, h = { x: t.x + p.x * 42, y: t.y + p.y * 42 }, g = n === "left" || n === "right", v = r === "left" || r === "right", E = [];
  if (vt(E, e), vt(E, m), Math.abs(m.x - h.x) < 0.5 || Math.abs(m.y - h.y) < 0.5)
    vt(E, h);
  else if (g !== v)
    vt(E, g ? { x: h.x, y: m.y } : { x: m.x, y: h.y }), vt(E, h);
  else if (g) {
    let O = (m.x + h.x) / 2 + o * 22;
    n === "right" && h.x < m.x && (O = Math.max(m.x, h.x) + 70 + o * 22), n === "left" && h.x > m.x && (O = Math.min(m.x, h.x) - 70 + o * 22), vt(E, { x: O, y: m.y }), vt(E, { x: O, y: h.y }), vt(E, h);
  } else {
    let O = (m.y + h.y) / 2 + o * 22;
    n === "bottom" && h.y < m.y && (O = Math.max(m.y, h.y) + 70 + o * 22), n === "top" && h.y > m.y && (O = Math.min(m.y, h.y) - 70 + o * 22), vt(E, { x: m.x, y: O }), vt(E, { x: h.x, y: O }), vt(E, h);
  }
  return vt(E, t), Xr(E);
}
function Wc(e, t, n) {
  if (Nn(e, t.from, t.to, n) === 0) return e;
  const r = _n(t.sourceSide), o = _n(t.targetSide), a = e[0], s = e[e.length - 1], d = { x: a.x + r.x * 42, y: a.y + r.y * 42 }, l = { x: s.x + o.x * 42, y: s.y + o.y * 42 }, p = Math.min(...n.map((le) => le.x)), m = Math.max(...n.map((le) => le.x + le.w)), h = Math.min(...n.map((le) => le.y)), g = Math.max(...n.map((le) => le.y + le.h)), v = 36, E = Math.round(t.laneOrdinal), O = h - 72 - Math.max(0, -E) * v, H = g + 72 + Math.max(0, E) * v, C = p - 72 - Math.max(0, -E) * v, _ = m + 72 + Math.max(0, E) * v, R = t.sourceSide === "left" || t.sourceSide === "right", oe = t.targetSide === "left" || t.targetSide === "right", P = [e], T = (le) => {
    P.push(Xr([a, d, ...le, l, s]));
  };
  return R && oe ? (T([{ x: d.x, y: O }, { x: l.x, y: O }]), T([{ x: d.x, y: H }, { x: l.x, y: H }])) : !R && !oe ? (T([{ x: C, y: d.y }, { x: C, y: l.y }]), T([{ x: _, y: d.y }, { x: _, y: l.y }])) : (T([{ x: l.x, y: d.y }]), T([{ x: d.x, y: l.y }]), T([{ x: d.x, y: O }, { x: l.x, y: O }]), T([{ x: _, y: d.y }, { x: _, y: l.y }])), P.filter((le) => le.every((Se) => Number.isFinite(Se.x) && Number.isFinite(Se.y))).sort((le, Se) => Nn(le, t.from, t.to, n) - Nn(Se, t.from, t.to, n) || Do(le) - Do(Se))[0];
}
function jc(e) {
  return e.length === 0 ? "" : e.map((t, n) => `${n === 0 ? "M" : "L"} ${t.x.toFixed(1)} ${t.y.toFixed(1)}`).join(" ");
}
function Gc({ model: e, options: t }) {
  return {
    mount(n) {
      const r = document.createElement("div");
      r.className = "archmap-prototype", r.style.cssText = "display:grid;grid-template-columns:minmax(280px,1fr) 280px;gap:16px;width:100%;height:100%;min-height:640px;box-sizing:border-box;padding:16px;background:#f8fafc;color:#172033;font:13px system-ui,sans-serif;overflow:auto;position:relative;";
      const o = document.createElement("style");
      o.textContent = [
        ".archmap-prototype *{box-sizing:border-box}",
        ".archmap-prototype-screen{min-height:360px;display:flex;align-items:center;justify-content:center;border:1px solid #cbd5e1;border-radius:8px;background:#fff;position:relative;overflow:hidden}",
        ".archmap-prototype-screen-content{position:relative;max-width:100%;max-height:100%;transition:transform .16s ease;transform-origin:center center}",
        ".archmap-prototype-screen-content img{max-width:100%;max-height:100%;object-fit:contain;display:block}",
        ".archmap-prototype-card{min-width:320px;max-width:720px;border:2px solid #315b92;border-radius:8px;padding:44px;background:#eef6ff;text-align:center}",
        ".archmap-prototype-title{font-size:22px;font-weight:800;margin-bottom:8px}",
        ".archmap-prototype-meta{color:#55657d}",
        ".archmap-prototype-hotspot{position:absolute;border:2px solid #2563eb;background:rgba(37,99,235,.14);border-radius:6px;cursor:pointer}",
        ".archmap-prototype-screen-controls{position:absolute;left:10px;bottom:10px;display:flex;gap:6px;z-index:3}",
        ".archmap-prototype-screen-controls button{padding:6px 8px;background:rgba(255,255,255,.92);box-shadow:0 1px 4px rgba(15,23,42,.14)}",
        ".archmap-prototype-panel{display:flex;flex-direction:column;gap:12px}",
        ".archmap-prototype.is-map .archmap-prototype-panel{position:absolute;right:28px;bottom:28px;width:280px;max-height:calc(100% - 56px);overflow:auto;z-index:6;padding:10px;border:1px solid rgba(148,163,184,.65);border-radius:10px;background:rgba(248,250,252,.90);box-shadow:0 12px 28px rgba(15,23,42,.16);backdrop-filter:blur(5px)}",
        ".archmap-prototype-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}",
        ".archmap-prototype button,.archmap-prototype select{border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#172033;padding:7px 9px;font:600 12px system-ui,sans-serif}",
        ".archmap-prototype button{cursor:pointer}",
        ".archmap-prototype button[aria-pressed='true']{background:#dbeafe;border-color:#6b93ca;color:#163b68}",
        ".archmap-prototype-transition{display:flex;justify-content:space-between;gap:8px;width:100%;text-align:left}",
        ".archmap-prototype-badge{display:inline-flex;border-radius:999px;background:#e2e8f0;color:#334155;padding:2px 7px;font-size:11px;font-weight:700}",
        ".archmap-prototype-warning{color:#92400e;font-weight:700}",
        ".archmap-prototype-error{color:#991b1b;font-weight:800}",
        ".archmap-prototype-card-panel{border:1px solid #d7dee9;border-radius:8px;background:#fff;padding:10px}",
        ".archmap-prototype-card-panel h3{margin:0 0 8px;font-size:13px}",
        ".archmap-prototype-card-panel ul{margin:0;padding-left:18px}",
        ".archmap-prototype-flow{width:100%;height:100%;min-height:520px;overflow:hidden;border:0;border-radius:0;background:#fff;position:relative;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}",
        ".archmap-prototype.is-map .archmap-prototype-flow{min-height:100%}",
        ".archmap-prototype-flow.is-dragging{cursor:grabbing}",
        ".archmap-prototype-flow-loading{display:flex;align-items:center;justify-content:center;color:#476283;font-weight:800}",
        ".archmap-prototype-flow-loading::after{content:'Rendering map...';padding:10px 14px;border:1px solid #cbd5e1;border-radius:999px;background:rgba(255,255,255,.9);box-shadow:0 4px 12px rgba(15,23,42,.10)}",
        ".archmap-prototype-flow-canvas{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;border:0;outline:0}",
        ".archmap-prototype-flow-svg{position:absolute;inset:0;overflow:visible;pointer-events:none}",
        ".archmap-prototype-flow-card{position:absolute;display:flex;flex-direction:column;border:2px solid #315b92;border-radius:10px;background:#f8fbff;box-shadow:0 2px 7px rgba(15,23,42,.10);overflow:hidden;cursor:pointer;-webkit-user-drag:none}",
        ".archmap-prototype-flow-card *{-webkit-user-drag:none}",
        ".archmap-prototype-flow-card.is-current{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.18)}",
        ".archmap-prototype-flow-card img{width:100%;height:202px;object-fit:contain;background:#fff;border-bottom:1px solid #d7dee9}",
        ".archmap-prototype-flow-fallback{height:202px;display:flex;align-items:center;justify-content:center;padding:16px;background:#eef6ff;color:#315b92;font-size:20px;font-weight:800;text-align:center;border-bottom:1px solid #d7dee9}",
        ".archmap-prototype-flow-label{padding:8px 10px;font-weight:800;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
        ".archmap-prototype-flow-kind{padding:0 10px 9px;text-align:center;color:#64748b;font-size:11px;font-weight:700}",
        ".archmap-prototype-flow-edge-label{font:700 12px system-ui,sans-serif;fill:#334155;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}",
        ".archmap-prototype-flow-controls{position:absolute;left:10px;bottom:10px;display:flex;gap:6px;z-index:3}",
        ".archmap-prototype-flow-controls button{padding:6px 8px;background:rgba(255,255,255,.92);box-shadow:0 1px 4px rgba(15,23,42,.14)}"
      ].join(""), r.appendChild(o);
      const a = document.createElement("div");
      a.className = "archmap-prototype-screen";
      const s = document.createElement("aside");
      s.className = "archmap-prototype-panel", r.append(a, s), n.innerHTML = "", n.appendChild(r);
      const d = Zr(e);
      let l = wn(e, t.scenario) ?? e.scenarios[0], p = Bn(e, l == null ? void 0 : l.id), m = 0, h = t.showHotspots === !0, g = "map", v = { x: 0, y: 0 }, E = 1, O = 1, H = !1, C, _, R = 0, oe = !1, P;
      const T = [], le = () => e.nodes.find((A) => A.id === p), Se = () => e.edges.filter((A) => A.from === p), $e = () => {
        if (!l) return;
        const A = l.steps[m];
        return A ? d(A) : void 0;
      }, S = (A, w) => {
        p && p !== A && T.push(p);
        const V = p;
        if (p = A, l && w) {
          const X = l.steps.findIndex((Ee) => {
            var _e;
            return ((_e = d(Ee)) == null ? void 0 : _e.id) === w.id;
          });
          X >= 0 && (m = Math.min(X + 1, l.steps.length));
        }
        k(), Ft(n, "archmap:prototype-screen-change", { from: V, to: A, edgeId: w == null ? void 0 : w.id, scenario: (l == null ? void 0 : l.id) ?? null }), w && Ft(n, "archmap:prototype-transition", { from: V, to: A, edgeId: w.id, scenario: (l == null ? void 0 : l.id) ?? null });
      }, he = (A) => {
        l = wn(e, A), m = 0, T.length = 0, p = Bn(e, l == null ? void 0 : l.id), H = !1, P = void 0, k(), Ft(n, "archmap:prototype-scenario-change", { scenario: (l == null ? void 0 : l.id) ?? null, start: p ?? null });
      }, Be = (A, w) => {
        var De;
        a.textContent = "";
        const V = document.createElement("div");
        if (V.className = "archmap-prototype-screen-content", V.style.transform = `scale(${O.toFixed(2)})`, !A) {
          const ke = document.createElement("div");
          ke.className = "archmap-prototype-card", ke.textContent = "No screen selected.", V.appendChild(ke), a.appendChild(V);
          return;
        }
        if (A.image && Po(A.image)) {
          const ke = document.createElement("img");
          ke.src = A.image, ke.alt = A.label, ke.loading = "lazy", ke.decoding = "async", V.appendChild(ke);
        } else {
          const ke = document.createElement("div");
          ke.className = "archmap-prototype-card";
          const Le = document.createElement("div");
          Le.className = "archmap-prototype-title", Le.textContent = A.label;
          const Ve = document.createElement("div");
          Ve.className = "archmap-prototype-meta", Ve.textContent = [A.kind, A.zone].filter(Boolean).join(" · ") || A.id, ke.append(Le, Ve), V.appendChild(ke);
        }
        a.appendChild(V);
        const X = document.createElement("div");
        X.className = "archmap-prototype-screen-controls";
        const Ee = () => {
          V.style.transform = `scale(${O.toFixed(2)})`;
        }, _e = xt("−", "archmap-prototype-screen-zoom-out");
        _e.title = "Zoom out", _e.addEventListener("click", () => {
          O = Math.max(0.5, O * 0.86), Ee();
        });
        const Pe = xt("Fit", "archmap-prototype-screen-fit");
        Pe.title = "Fit screen", Pe.addEventListener("click", () => {
          O = 1, Ee();
        });
        const be = xt("+", "archmap-prototype-screen-zoom-in");
        if (be.title = "Zoom in", be.addEventListener("click", () => {
          O = Math.min(2.5, O * 1.18), Ee();
        }), X.append(_e, Pe, be), a.appendChild(X), !h || !((De = A.frame) != null && De.width) || !A.frame.height) return;
        const Te = 100 / A.frame.width, Fe = 100 / A.frame.height;
        for (const ke of w) {
          if (!ke.hotspot) continue;
          const Le = document.createElement("button");
          Le.type = "button", Le.className = "archmap-prototype-hotspot", Le.title = To(ke), Le.style.left = `${ke.hotspot.x * Te}%`, Le.style.top = `${ke.hotspot.y * Fe}%`, Le.style.width = `${ke.hotspot.width * Te}%`, Le.style.height = `${ke.hotspot.height * Fe}%`, Le.addEventListener("click", () => {
            Ft(n, "archmap:prototype-hotspot-click", { from: ke.from, to: ke.to, edgeId: ke.id, scenario: (l == null ? void 0 : l.id) ?? null }), S(ke.to, ke);
          }), V.appendChild(Le);
        }
      }, Ie = (A) => {
        const w = Nc(e, l), V = new Map(w.nodes.map((_e) => [_e.node.id, _e])), X = document.createElement("div");
        X.className = "archmap-prototype-flow-canvas", X.style.width = `${w.width}px`, X.style.height = `${w.height}px`;
        const Ee = { key: A, canvas: X, width: w.width, height: w.height, cardById: /* @__PURE__ */ new Map() };
        return W(Ee, w, V), Ee;
      }, B = () => {
        C == null || C(), C = void 0, _ = void 0, R++, a.textContent = "", a.className = "archmap-prototype-flow";
        const A = new AbortController();
        C = () => {
          var Ve;
          if (_ !== void 0) {
            try {
              (Ve = a.releasePointerCapture) == null || Ve.call(a, _);
            } catch {
            }
            _ = void 0;
          }
          a.classList.remove("is-dragging"), A.abort();
        };
        const w = (l == null ? void 0 : l.id) ?? "";
        (P == null ? void 0 : P.key) !== w && (P = Ie(w));
        const { canvas: V, width: X, height: Ee, cardById: _e } = P;
        for (const [Ve, Ue] of _e) Ue.classList.toggle("is-current", Ve === p);
        const Pe = () => {
          V.style.transform = `translate(${v.x.toFixed(1)}px, ${v.y.toFixed(1)}px) scale(${E.toFixed(3)})`;
        }, be = () => {
          const Ve = a.getBoundingClientRect(), Ue = Math.max(1, Ve.width), rt = Math.max(1, Ve.height);
          E = Math.min(1, Math.max(0.25, Math.min((Ue - 56) / X, (rt - 56) / Ee))), v = {
            x: (Ue - X * E) / 2,
            y: (rt - Ee * E) / 2
          }, Pe();
        }, Te = (Ve, Ue, rt) => {
          const it = a.getBoundingClientRect(), ue = Ue === void 0 ? it.left + it.width / 2 : Ue, Oe = rt === void 0 ? it.top + it.height / 2 : rt, je = ue - it.left, Ge = Oe - it.top, He = { x: (je - v.x) / E, y: (Ge - v.y) / E };
          E = Math.min(2.5, Math.max(0.25, E * Ve)), v = { x: je - He.x * E, y: Ge - He.y * E }, Pe();
        };
        D(A, Pe, Te);
        const Fe = document.createElement("div");
        Fe.className = "archmap-prototype-flow-controls", Fe.addEventListener("pointerdown", (Ve) => Ve.stopPropagation());
        const De = xt("−", "archmap-prototype-flow-zoom-out");
        De.title = "Zoom out", De.addEventListener("click", () => Te(0.85));
        const ke = xt("Fit", "archmap-prototype-flow-fit");
        ke.title = "Fit map", ke.addEventListener("click", () => {
          H = !1, be(), H = !0;
        });
        const Le = xt("+", "archmap-prototype-flow-zoom-in");
        Le.title = "Zoom in", Le.addEventListener("click", () => Te(1.18)), Fe.append(De, ke, Le), a.appendChild(V), a.appendChild(Fe), H ? (Pe(), On(n, "ready")) : requestAnimationFrame(() => {
          be(), H = !0, On(n, "ready");
        });
      }, D = (A, w, V) => {
        let X;
        oe = !1;
        const Ee = (be) => {
          var Fe;
          if (be.button !== 0) return;
          const Te = be.target instanceof Element ? be.target : null;
          Te != null && Te.closest("select,input,textarea,a,.archmap-prototype-panel,.archmap-prototype-flow-controls") || (X = { pointerId: be.pointerId, x: be.clientX, y: be.clientY, panX: v.x, panY: v.y }, _ = be.pointerId, oe = !1, a.classList.add("is-dragging"), (Fe = a.setPointerCapture) == null || Fe.call(a, be.pointerId), be.preventDefault());
        }, _e = (be) => {
          if (!X || be.pointerId !== X.pointerId) return;
          const Te = be.clientX - X.x, Fe = be.clientY - X.y;
          Math.abs(Te) + Math.abs(Fe) > 4 && (oe = !0), v = { x: X.panX + Te, y: X.panY + Fe }, w(), be.preventDefault();
        };
        a.addEventListener("pointerdown", Ee, { signal: A.signal, capture: !0 }), a.addEventListener("pointermove", _e, { signal: A.signal }), window.addEventListener("pointermove", _e, { signal: A.signal });
        const Pe = (be) => {
          var Te;
          if (!(!X || be.pointerId !== X.pointerId)) {
            X = void 0, _ = void 0, a.classList.remove("is-dragging");
            try {
              (Te = a.releasePointerCapture) == null || Te.call(a, be.pointerId);
            } catch {
            }
          }
        };
        a.addEventListener("pointerup", Pe, { signal: A.signal }), a.addEventListener("pointercancel", Pe, { signal: A.signal }), a.addEventListener("lostpointercapture", Pe, { signal: A.signal }), window.addEventListener("pointerup", Pe, { signal: A.signal }), window.addEventListener("pointercancel", Pe, { signal: A.signal }), window.addEventListener("blur", () => C == null ? void 0 : C(), { signal: A.signal }), a.addEventListener("wheel", (be) => {
          be.preventDefault();
          const Te = a.getBoundingClientRect(), Fe = Br(be, Te.height), De = be.deltaX * Fe, ke = be.deltaY * Fe;
          if (be.ctrlKey) {
            V(Math.exp(-ke * 15e-4), be.clientX, be.clientY);
            return;
          }
          const Le = be.shiftKey && Math.abs(De) < Math.abs(ke) ? ke : De;
          v = {
            x: v.x - Le * xn,
            y: v.y - ke * xn
          }, w();
        }, { passive: !1, signal: A.signal });
      }, W = (A, w, V) => {
        const X = A.canvas, Ee = Rt("svg");
        Ee.classList.add("archmap-prototype-flow-svg"), Yt(Ee, { width: w.width, height: w.height, viewBox: `0 0 ${w.width} ${w.height}` });
        const _e = Rt("defs");
        Ee.appendChild(_e);
        const Pe = new Set(w.nodes.map((ue) => ue.node.id)), be = e.edges.filter((ue) => Pe.has(ue.from) && Pe.has(ue.to)), Te = /* @__PURE__ */ new Map();
        for (const ue of be) Te.set(ue.from, [...Te.get(ue.from) ?? [], ue]);
        const Fe = /* @__PURE__ */ new Map(), De = (ue) => {
          const Oe = Fe.get(ue);
          if (Oe) return Oe;
          const je = zc(ue), Ge = Rt("marker");
          Yt(Ge, { id: je, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" });
          const He = Rt("path");
          return Yt(He, { d: "M 0 0 L 10 5 L 0 10 z", fill: ue }), Ge.appendChild(He), _e.appendChild(Ge), Fe.set(ue, je), je;
        }, ke = /* @__PURE__ */ new Map(), Le = [];
        for (const ue of be) {
          const Oe = V.get(ue.from), je = V.get(ue.to);
          if (!Oe || !je) continue;
          const Ge = Dc(Oe, je), He = { edge: ue, from: Oe, to: je, ...Ge, laneOrdinal: 0 };
          Le.push(He);
          const ct = fn(ue.from, He.sourceSide), at = fn(ue.to, He.targetSide), Me = ke.get(ct);
          Me ? Me.push(He) : ke.set(ct, [He]);
          const Re = ke.get(at);
          Re ? Re.push(He) : ke.set(at, [He]);
        }
        for (const [ue, Oe] of ke) {
          const je = ue.slice(0, ue.indexOf(":"));
          Oe.sort((Ge, He) => No(Ge, je) - No(He, je) || Ge.edge.id.localeCompare(He.edge.id));
        }
        const Ve = /* @__PURE__ */ new Map();
        for (const ue of Le) {
          const Oe = Rc(ue), je = Ve.get(Oe);
          je ? je.push(ue) : Ve.set(Oe, [ue]);
        }
        for (const ue of Ve.values())
          ue.sort((Oe, je) => {
            const Ge = (Oe.from.y + Oe.to.y) / 2, He = (je.from.y + je.to.y) / 2;
            return Ge - He || Oe.edge.id.localeCompare(je.edge.id);
          }), ue.forEach((Oe, je) => {
            Oe.laneOrdinal = je - (ue.length - 1) / 2;
          });
        const Ue = [];
        for (const ue of Le) {
          const { edge: Oe, from: je, to: Ge } = ue, He = ke.get(fn(Oe.from, ue.sourceSide)) ?? [ue], ct = ke.get(fn(Oe.to, ue.targetSide)) ?? [ue], at = Math.max(0, He.indexOf(ue)), Me = Math.max(0, ct.indexOf(ue)), Re = Oo(je, ue.sourceSide, at, He.length), Je = Oo(Ge, ue.targetSide, Me, ct.length), ut = Wc(Hc(Re, Je, ue.sourceSide, ue.targetSide, ue.laneOrdinal), ue, w.nodes);
          Ue.push({ edge: Oe, points: ut });
        }
        const rt = Na(Ue.map(({ edge: ue, points: Oe }) => ({ id: ue.id, points: Oe })));
        for (const { edge: ue, points: Oe } of Ue) {
          const je = document.createDocumentFragment(), Ge = Te.get(ue.from) ?? [ue], He = $c(ue, Math.max(0, Ge.indexOf(ue)), Ge.length), ct = Rt("path");
          Yt(ct, {
            d: rt.get(ue.id) ?? jc(Oe),
            fill: "none",
            stroke: He,
            "stroke-width": 2,
            "marker-end": `url(#${De(He)})`
          }), je.appendChild(ct);
          const at = Rt("text");
          at.classList.add("archmap-prototype-flow-edge-label"), at.textContent = ue.trigger ?? ue.label ?? ue.flow ?? "";
          const Me = Oe[0] ?? { x: 0, y: 0 }, Re = Oe[1] ?? Me, Je = (Me.x + Re.x) / 2, ut = (Me.y + Re.y) / 2 - 8;
          Yt(at, { x: Je, y: ut, "text-anchor": "middle", fill: He }), at.textContent && je.appendChild(at), Ee.appendChild(je);
        }
        X.appendChild(Ee);
        const it = document.createDocumentFragment();
        for (const ue of w.nodes) {
          const Oe = document.createElement("button");
          if (Oe.type = "button", Oe.className = "archmap-prototype-flow-card", Oe.style.left = `${ue.x}px`, Oe.style.top = `${ue.y}px`, Oe.style.width = `${ue.w}px`, Oe.style.height = `${ue.h}px`, Oe.title = `Open ${ue.node.label}`, ue.node.image && Po(ue.node.image)) {
            const He = document.createElement("img");
            He.src = ue.node.image, He.alt = ue.node.label, He.loading = "lazy", He.decoding = "async", Oe.appendChild(He);
          } else {
            const He = document.createElement("div");
            He.className = "archmap-prototype-flow-fallback", He.textContent = ue.node.label, Oe.appendChild(He);
          }
          const je = document.createElement("div");
          je.className = "archmap-prototype-flow-label", je.textContent = ue.node.label;
          const Ge = document.createElement("div");
          Ge.className = "archmap-prototype-flow-kind", Ge.textContent = [ue.node.kind, ue.node.zone].filter(Boolean).join(" / ") || ue.node.id, Oe.append(je, Ge), Oe.addEventListener("click", () => {
            oe || (p = ue.node.id, g = "play", k());
          }), A.cardById.set(ue.node.id, Oe), it.appendChild(Oe);
        }
        X.appendChild(it);
      }, Z = () => {
        if ((P == null ? void 0 : P.key) === ((l == null ? void 0 : l.id) ?? "")) {
          B();
          return;
        }
        C == null || C(), C = void 0, _ = void 0;
        const A = ++R;
        a.textContent = "", a.className = "archmap-prototype-flow archmap-prototype-flow-loading", On(n, "loading"), requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            A !== R || !r.isConnected || B();
          });
        });
      }, k = () => {
        var rt, it, ue, Oe, je, Ge, He, ct, at;
        const A = le(), w = Se();
        r.classList.toggle("is-map", g === "map"), r.style.gridTemplateColumns = g === "map" ? "1fr" : "minmax(280px,1fr) 280px", r.style.overflow = g === "map" ? "hidden" : "auto", g === "map" ? Z() : (C == null || C(), C = void 0, R++, a.className = "archmap-prototype-screen", Be(A, w)), s.textContent = "";
        const V = document.createElement("div");
        V.className = "archmap-prototype-row";
        const X = xt("Map", "archmap-prototype-mode-map");
        X.setAttribute("aria-pressed", String(g === "map")), X.addEventListener("click", () => {
          g = "map", k();
        });
        const Ee = xt("Play", "archmap-prototype-mode-play");
        Ee.setAttribute("aria-pressed", String(g === "play")), Ee.addEventListener("click", () => {
          g = "play", k();
        }), V.append(X, Ee), s.appendChild(V);
        const _e = document.createElement("div");
        _e.className = "archmap-prototype-row";
        const Pe = xt("Back", "archmap-prototype-back");
        Pe.disabled = T.length === 0, Pe.addEventListener("click", () => {
          const Me = T.pop();
          Me && (p = Me, k(), Ft(n, "archmap:prototype-screen-change", { from: A == null ? void 0 : A.id, to: Me, edgeId: null, scenario: (l == null ? void 0 : l.id) ?? null }));
        });
        const be = xt("Next", "archmap-prototype-next");
        be.disabled = !$e() && w.length === 0, be.addEventListener("click", () => {
          const Me = $e() ?? w[0];
          Me && S(Me.to, Me);
        });
        const Te = xt("Reset", "archmap-prototype-reset");
        if (Te.disabled = !l && T.length === 0, Te.addEventListener("click", () => {
          m = 0, T.length = 0, p = Bn(e, l == null ? void 0 : l.id), k();
        }), _e.append(Pe, be, Te), s.appendChild(_e), e.scenarios.length > 0) {
          const Me = document.createElement("select");
          Me.className = "archmap-prototype-scenario";
          for (const Re of e.scenarios) {
            const Je = document.createElement("option");
            Je.value = Re.id, Je.textContent = Re.label ?? Re.id, Je.selected = Re.id === (l == null ? void 0 : l.id), Me.appendChild(Je);
          }
          Me.addEventListener("change", () => he(Me.value)), s.appendChild(Me);
        }
        if (!!((rt = A == null ? void 0 : A.frame) != null && rt.width) && !!A.frame.height && w.some((Me) => Me.hotspot)) {
          const Me = xt(h ? "Hide hotspots" : "Show hotspots", "archmap-prototype-hotspots");
          Me.addEventListener("click", () => {
            h = !h, k();
          }), s.appendChild(Me);
        }
        const De = document.createElement("div");
        De.className = "archmap-prototype-card-panel";
        const ke = document.createElement("h3");
        ke.textContent = "Outgoing transitions", De.appendChild(ke);
        for (const Me of w) {
          const Re = xt(To(Me), "archmap-prototype-transition"), Je = ((it = e.nodes.find((st) => st.id === Me.to)) == null ? void 0 : it.label) ?? Me.to, ut = document.createElement("span");
          ut.className = "archmap-prototype-badge", ut.textContent = Me.trigger ?? Me.flow ?? "transition", Re.textContent = "", Re.append(document.createTextNode(Je), ut), Re.addEventListener("click", () => S(Me.to, Me)), De.appendChild(Re);
        }
        s.appendChild(De);
        const Le = document.createElement("div");
        Le.className = "archmap-prototype-card-panel";
        const Ve = document.createElement("h3");
        Ve.textContent = `Overlays: ${(t.overlays ?? []).join(", ") || "none"}`, Le.appendChild(Ve);
        const Ue = document.createElement("ul");
        if ((ue = t.overlays) != null && ue.includes("dataflow"))
          for (const Me of Tc(e, w)) {
            const Re = document.createElement("li");
            Re.textContent = `dataflow: ${Me.label ?? Me.id}${Me.classification ? ` (${Me.classification})` : ""}`, Ue.appendChild(Re);
          }
        if ((Oe = t.overlays) != null && Oe.includes("auth"))
          for (const Me of w.filter((Re) => Re.auth || Re.flow === "auth_check")) {
            const Re = document.createElement("li");
            Re.textContent = `auth: ${((je = Me.auth) == null ? void 0 : je.token) ?? Me.flow ?? Me.id}${(Ge = Me.auth) != null && Ge.issuer ? ` / issuer ${Me.auth.issuer}` : ""}`, Ue.appendChild(Re);
          }
        if ((He = t.overlays) != null && He.includes("boundary"))
          for (const Me of w.filter((Re) => Re.boundaryCrossing)) {
            const Re = document.createElement("li");
            Re.textContent = `boundary: ${Me.label ?? Me.id}`, Ue.appendChild(Re);
          }
        if ((ct = t.overlays) != null && ct.includes("permission"))
          for (const Me of e.permissions.filter((Re) => Re.resource === p || typeof Re.resource != "string" && Re.resource.id === p)) {
            const Re = document.createElement("li");
            Re.textContent = `permission: ${Me.principal} ${Me.action}`, Ue.appendChild(Re);
          }
        if ((at = t.overlays) != null && at.includes("validation"))
          for (const Me of Pc(e, p ?? "", w, (l == null ? void 0 : l.id) ?? null)) {
            const Re = document.createElement("li");
            Re.className = Me.level === "error" ? "archmap-prototype-error" : Me.level === "warning" ? "archmap-prototype-warning" : "", Re.textContent = `${Me.code}: ${Me.message}`, Ue.appendChild(Re);
          }
        Le.appendChild(Ue), s.appendChild(Le);
      };
      return k(), {
        dispose() {
          C == null || C(), r.remove();
        },
        setScenario: he,
        getScenario: () => (l == null ? void 0 : l.id) ?? null,
        goToScreen: (A) => {
          e.nodes.some((w) => w.id === A) && S(A);
        },
        getCurrentScreen: () => p ?? null,
        next: () => {
          const A = $e() ?? Se()[0];
          A && S(A.to, A);
        },
        back: () => {
          const A = T.pop();
          A && (p = A, k());
        },
        toggleHotspots: (A) => {
          h = A ?? !h, k();
        }
      };
    }
  };
}
const Mn = /* @__PURE__ */ new Map();
function Et(e, t) {
  Mn.set(e, t);
}
function rd(e) {
  return Mn.get(e);
}
function Vc(e) {
  return {
    direction: e.direction,
    width: 1,
    height: 1,
    depth: 1,
    nodes: e.nodes.map((t) => ({
      id: t.id,
      label: t.label,
      shape: t.shape,
      x: 0,
      y: 0,
      z: 0,
      w: 1,
      h: 1,
      abstraction: t.abstraction
    })),
    zones: [],
    boundaries: [],
    edges: []
  };
}
function qc(e, t, n) {
  return t.view === "prototype" ? Vc(e) : Ai(e, sl(t, n));
}
function Ro() {
  return [...Mn.keys()];
}
function Uc(e) {
  var n;
  const t = (n = e == null ? void 0 : e.querySelector) == null ? void 0 : n.call(e, "svg.archmap");
  if (t) {
    if ("outerHTML" in t && typeof t.outerHTML == "string") return t.outerHTML;
    if (typeof XMLSerializer < "u") return new XMLSerializer().serializeToString(t);
  }
}
function Yc(e) {
  const t = (a) => {
    const s = e.match(new RegExp(`\\s${a}="([^"]+)"`));
    if (!s) return;
    const d = Number.parseFloat(s[1]);
    return Number.isFinite(d) && d > 0 ? d : void 0;
  }, n = t("width"), r = t("height");
  if (n && r) return { width: n, height: r };
  const o = e.match(/\sviewBox="([^"]+)"/);
  if (o) {
    const a = o[1].trim().split(/\s+/).map(Number);
    if (a.length === 4 && Number.isFinite(a[2]) && Number.isFinite(a[3]) && a[2] > 0 && a[3] > 0)
      return { width: a[2], height: a[3] };
  }
  return { width: 1200, height: 800 };
}
function Kc(e) {
  return new Promise((t, n) => {
    e.toBlob((r) => {
      r ? t(r) : n(new Error("Failed to create PNG blob from canvas."));
    }, "image/png");
  });
}
async function Zc(e, t = {}) {
  if (typeof document > "u" || typeof Image > "u" || typeof Blob > "u" || typeof URL > "u")
    throw new Error("PNG export requires a browser DOM.");
  const { width: n, height: r } = Yc(e), o = Math.max(0.25, Math.min(6, t.scale ?? 2)), a = document.createElement("canvas");
  a.width = Math.ceil(n * o), a.height = Math.ceil(r * o);
  const s = a.getContext("2d");
  if (!s) throw new Error("PNG export could not create a 2D canvas context.");
  s.fillStyle = t.background ?? "#ffffff", s.fillRect(0, 0, a.width, a.height), s.scale(o, o);
  const d = new Image(), l = URL.createObjectURL(new Blob([e], { type: "image/svg+xml;charset=utf-8" }));
  try {
    return await new Promise((p, m) => {
      d.onload = () => p(), d.onerror = () => m(new Error("PNG export could not load the rendered SVG.")), d.src = l;
    }), s.drawImage(d, 0, 0, n, r), await Kc(a);
  } finally {
    URL.revokeObjectURL(l);
  }
}
async function Fo(e, t, n = "png") {
  if (typeof document > "u" || typeof URL > "u")
    throw new Error("Download requires a browser DOM.");
  const r = URL.createObjectURL(e);
  try {
    const o = document.createElement("a");
    o.href = r, o.download = t.endsWith(`.${n}`) ? t : `${t}.${n}`, o.rel = "noopener", document.body.appendChild(o), o.click(), o.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(r), 0);
  }
}
function Xc(e) {
  const t = e.filter((a) => a.level === "error").length, n = e.filter((a) => a.level === "warning").length, r = e.filter((a) => a.level === "suggestion").length, o = e.filter((a) => a.level === "info").length;
  return `Errors ${t} / Warnings ${n} / Suggestions ${r} / Infos ${o}`;
}
function Qr(e) {
  if (e)
    return typeof e != "string" ? e : typeof document < "u" ? document.querySelector(e) ?? void 0 : void 0;
}
function Qc(e) {
  if (e.classList.contains("archmap-node")) return "node";
  if (e.classList.contains("archmap-edge")) return "edge";
  if (e.classList.contains("archmap-zone")) return "zone";
  if (e.classList.contains("archmap-boundary")) return "boundary";
  if (e.classList.contains("archmap-permission-edge")) return "permission";
}
function Jr(e, t) {
  if (!t) return;
  if (t.type !== "diagnostic") return t;
  const n = e.diagnostics[Number(t.id)] ?? e.diagnostics.find((o) => o.code === t.id), r = (n == null ? void 0 : n.target) ?? (n != null && n.ref ? { type: n.ref.kind, id: n.ref.id } : void 0);
  return !r || r.type === "view" ? t : { type: r.type, id: r.id };
}
function Jc(e) {
  if (e.type === "diagnostic") return;
  const t = We(e.id);
  if (e.type === "node") return `(<g class=")(archmap-node[^"]*)(" data-id="${t}")`;
  if (e.type === "edge") return `(<g class=")(archmap-edge[^"]*)(" data-id="${t}")`;
  if (e.type === "zone") return `(<g class=")(archmap-zone[^"]*)(" data-id="${t}")`;
  if (e.type === "boundary") return `(<g class=")(archmap-boundary[^"]*)(" data-id="${t}")`;
  if (e.type === "permission") return `(<g class=")(archmap-overlay-edge archmap-permission-edge[^"]*)(" data-id="permission:${t}:[^"]*")`;
}
function el(e, t, n) {
  const r = Jr(t, n);
  if (!r) return e;
  const o = Jc(r);
  return o ? e.replace(new RegExp(o), (a, s, d, l) => d.includes("archmap-selected") ? `${s}${d}${l}` : `${s}${d} archmap-selected${l}`) : e;
}
function tl(e) {
  var t;
  (t = e.querySelectorAll) == null || t.call(e, ".archmap-selected").forEach((n) => n.classList.remove("archmap-selected"));
}
function ei(e, t) {
  var a, s;
  if (tl(e), t.type === "diagnostic") return;
  const n = typeof CSS < "u" && CSS.escape ? CSS.escape(t.id) : t.id.replace(/["\\]/g, "\\$&"), o = {
    node: `.archmap-node[data-id="${n}"]`,
    edge: `.archmap-edge[data-id="${n}"]`,
    zone: `.archmap-zone[data-id="${n}"]`,
    boundary: `.archmap-boundary[data-id="${n}"]`,
    permission: `.archmap-permission-edge[data-id^="permission:${n}:"]`
  }[t.type];
  o && ((s = (a = e.querySelector) == null ? void 0 : a.call(e, o)) == null || s.classList.add("archmap-selected"));
}
function nl(e, t, n) {
  const r = (a) => {
    switch (a.type) {
      case "node":
        return t.nodes.find((s) => s.id === a.id);
      case "edge":
        return t.edges.find((s) => s.id === a.id);
      case "zone":
        return t.zones.find((s) => s.id === a.id);
      case "boundary":
        return t.boundaries.find((s) => s.id === a.id);
      case "permission":
        return t.permissions.find((s) => s.id === a.id);
      case "identity":
        return t.identities.find((s) => s.id === a.id);
      case "data":
        return t.data.find((s) => s.id === a.id);
      case "diagnostic":
        return t.diagnostics[Number(a.id)] ?? t.diagnostics.find((s) => s.code === a.id);
    }
  }, o = (a) => {
    const s = a.target instanceof Element ? a.target.closest(".archmap-node,.archmap-edge,.archmap-zone,.archmap-boundary,.archmap-permission-edge") : null;
    if (!s) return;
    const d = Qc(s), l = s.getAttribute("data-id");
    if (!d || !l) return;
    const p = d === "permission" ? l.split(":")[1] ?? l : l, m = { type: d, id: p };
    ei(e, m), bn(t, m, n), e.dispatchEvent(new CustomEvent(`archmap:select-${d}`, { detail: { selection: m, [d]: r(m) }, bubbles: !0 }));
  };
  return e.addEventListener("click", o), () => e.removeEventListener("click", o);
}
function ol(e, t, n, r) {
  const o = Qr(n);
  if (!o) return;
  const a = (s) => {
    const d = s.target instanceof Element ? s.target.closest("[data-diagnostic-index]") : null, l = d == null ? void 0 : d.getAttribute("data-diagnostic-index");
    if (l == null) return;
    const p = { type: "diagnostic", id: l }, m = Jr(t, p);
    m && ei(e, m), bn(t, p, r), e.dispatchEvent(new CustomEvent("archmap:select-diagnostic", {
      detail: { selection: p, diagnostic: t.diagnostics[Number(l)] },
      bubbles: !0
    }));
  };
  return o.addEventListener("click", a), () => o.removeEventListener("click", a);
}
function Ho(e, t) {
  var r;
  const n = (r = e == null ? void 0 : e.querySelector) == null ? void 0 : r.call(e, "svg.archmap");
  n == null || n.classList.toggle("archmap-abstraction-locked", t), typeof HTMLElement < "u" && e instanceof HTMLElement && e.classList.toggle("archmap-abstraction-locked", t);
}
function rl(e, t, n, r) {
  const o = (a) => {
    const s = a.target instanceof Element ? a.target : null, d = s == null ? void 0 : s.closest(".archmap-node[data-abstraction-key]"), l = d == null ? void 0 : d.getAttribute("data-abstraction-key");
    if (l) {
      if (r()) return;
      a.preventDefault(), a.stopPropagation(), "stopImmediatePropagation" in a && a.stopImmediatePropagation(), n(l);
      return;
    }
    const p = s == null ? void 0 : s.closest(".archmap-zone[data-id]"), m = p == null ? void 0 : p.getAttribute("data-id");
    if (m) {
      if (r()) return;
      a.preventDefault(), a.stopPropagation(), "stopImmediatePropagation" in a && a.stopImmediatePropagation(), t(`zone:${m}`);
      return;
    }
    const h = s == null ? void 0 : s.closest(".archmap-subgraph[data-id]"), g = h == null ? void 0 : h.getAttribute("data-id");
    g && (r() || (a.preventDefault(), a.stopPropagation(), "stopImmediatePropagation" in a && a.stopImmediatePropagation(), t(`subgraph:${g}`)));
  };
  return e.addEventListener("click", o, { capture: !0 }), () => e.removeEventListener("click", o, { capture: !0 });
}
function il(e, t) {
  zt(e);
  const n = e.diagnostics.map((o, a) => ({ d: o, index: a })).filter(({ d: o }) => ar(o, t)), r = n.map(({ d: o, index: a }) => {
    const s = o.target ? ` ${o.target.type}:${o.target.id}` : "", d = o.target ? ` data-target-type="${We(o.target.type)}" data-target-id="${We(o.target.id)}"` : "";
    return `<li class="archmap-diagnostic archmap-diagnostic-${We(o.level ?? o.severity)}"><button type="button" data-diagnostic-index="${a}"${d}><strong>${We(o.code)}</strong>${We(s)}: ${We(o.message)}</button></li>`;
  }).join("");
  return `<div class="archmap-diagnostics" role="status"><div class="archmap-diagnostics-summary">${We(Xc(n.map(({ d: o }) => o)))}</div><ul>${r}</ul></div>`;
}
function Wo(e, t, n) {
  const r = il(e, n), o = Qr(t);
  return o && "innerHTML" in o && (o.innerHTML = r), r;
}
Et("overview", pc);
Et("zone", fc);
Et("layer", uc);
Et("auth", Mc);
Et("dataflow", Sc);
Et("boundary", Ac);
Et("validation", Ec);
Et("prototype", Gc);
Et("3d", ({ model: e }) => (e.warnings.push(fe("view_3d_unavailable", "3D renderer is not installed. Import @archmap/core/views3d/three-view and call installThreeView() to enable it.", { type: "view", id: "3d" })), `<svg class="archmap archmap-view-3d archmap-view-unavailable" viewBox="0 0 640 220" width="640" height="220" xmlns="http://www.w3.org/2000/svg"><style>.archmap-view-unavailable text{font:500 14px system-ui,sans-serif;fill:#3a4a63}.archmap-view-unavailable rect{fill:#fff7ed;stroke:#c85a46;stroke-width:1.5}</style><rect x="16" y="16" width="608" height="188" rx="8" ry="8" /><text x="40" y="86">${We("3D view is not installed in the core bundle.")}</text><text x="40" y="116">${We("Import @archmap/core/views3d/three-view and call installThreeView().")}</text></svg>`));
const jo = {
  layer: "topo"
}, Go = {
  layer: "layer"
}, al = 96;
function sl(e, t) {
  return {
    direction: t.direction,
    rankBy: t.rankBy ?? jo[e.requestedView] ?? jo[e.view],
    laneBy: Go[e.requestedView] ?? Go[e.view],
    laneGap: e.requestedView === "overview" ? al : void 0,
    stackZoneBlocks: e.requestedView === "layer"
  };
}
function cl(e, t) {
  for (const n of t)
    Kt.has(n) || e.warnings.push(fe("unknown_overlay", `Unknown overlay "${n}". Known overlays: ${[...Kt].join(", ")}.`, { type: "view", id: n }));
}
function ll(e, t) {
  if (t.length === 0) return e;
  const n = t.map((o) => o.replace(/[^a-z0-9_-]/gi, "-")).join(" "), r = t.map((o) => `archmap-overlay-${o.replace(/[^a-z0-9_-]/gi, "-")}`).join(" ");
  return e.replace(
    /^<svg\b([^>]*)>/,
    (o, a) => `<svg${a.includes('class="') ? a.replace(/class="([^"]*)"/, `class="$1 ${r}"`) : `${a} class="${r}"`} data-overlays="${n}">`
  );
}
function dl(e) {
  var n;
  const t = (n = e.view) == null ? void 0 : n.default;
  return typeof t == "string" ? t : t == null ? void 0 : t.base;
}
function pl(e) {
  var n;
  const t = (n = e.view) == null ? void 0 : n.default;
  return typeof t == "object" ? t.overlays ?? [] : [];
}
function ul(e, t, n, r, o) {
  var H;
  if (r.length === 0 && !o || n !== "overview" && n !== "zone" && n !== "layer") return;
  const a = Jt(e, t, r, o ? { phase: o.phaseId, baseView: n, view: n } : { baseView: n, view: n }), s = o ? Oi(o) : void 0, d = new Set(e.nodes.filter((C) => {
    var _;
    return ((_ = C.abstraction) == null ? void 0 : _.target) === "zone";
  }).map((C) => C.abstraction.id)), l = new Set(e.nodes.filter((C) => {
    var _;
    return ((_ = C.abstraction) == null ? void 0 : _.target) === "subgraph";
  }).map((C) => C.abstraction.id)), p = (C) => d.size === 0 ? C : C.filter((_) => !d.has(_.id)), m = (C) => l.size === 0 ? C : C.filter((_) => !l.has(_.id)), h = /* @__PURE__ */ new Set();
  if (n === "zone") {
    const C = new Map(e.nodes.map((_) => [_.id, _.resolvedZone === "unknown" ? void 0 : _.resolvedZone ?? _.zone]));
    for (const _ of t.edges) {
      const R = C.get(_.from), oe = C.get(_.to);
      R !== void 0 && oe !== void 0 && R !== oe && h.add(_.id);
    }
  }
  const g = a.emphasizeEdges || h.size ? /* @__PURE__ */ new Set([...a.emphasizeEdges ?? [], ...h]) : void 0, v = n === "layer" ? [{ boxes: Yr({ model: e, layout: t }), boxClass: "archmap-layer" }] : n === "zone" ? [{ boxes: p(t.zones), boxClass: "archmap-zone" }] : [], E = (H = a.boxGroups) == null ? void 0 : H.map((C) => C.boxClass === "archmap-zone" ? { ...C, boxes: p(C.boxes) } : C.boxClass === "archmap-subgraph" ? { ...C, boxes: m(C.boxes) } : C), O = n === "overview" ? Ur(e, t) : void 0;
  return Tt({
    layout: t,
    viewClass: n,
    boxGroups: [
      ...v,
      ...E ?? []
    ],
    emphasizeNodes: a.emphasizeNodes,
    emphasizeEdges: g,
    nodeBadges: a.nodeBadges,
    edgeBadges: a.edgeBadges,
    overlayEdges: a.overlayEdges,
    nodeIcons: Pt(e),
    nodeExtraClasses: s == null ? void 0 : s.nodeExtraClasses,
    edgeExtraClasses: s == null ? void 0 : s.edgeExtraClasses,
    boxExtraClasses: s == null ? void 0 : s.boxExtraClasses,
    ...O ?? {}
  });
}
function fl(e, t) {
  if (!t) return e;
  const n = t.replace(/[^a-z0-9_-]/gi, "-");
  return e.replace(/^<svg\b([^>]*)>/, (r, o) => `<svg${o.includes('class="') ? o.replace(/class="([^"]*)"/, `class="$1 archmap-phase-${n}"`) : `${o} class="archmap-phase-${n}"`} data-phase="${We(t)}">`);
}
function hl(e, t) {
  return t ? e.replace(/<svg([^>]*)class="([^"]*)"/, (n, r, o) => o.includes("archmap-abstraction-locked") ? `<svg${r}class="${o}"` : `<svg${r}class="${o} archmap-abstraction-locked"`) : e;
}
function Jn(e, t = {}) {
  const n = t.baseView ?? t.view ?? dl(e) ?? "overview", r = t.renderMode ?? "2d", o = {
    view: r === "3d" || r === "isometric" ? "3d" : n,
    requestedView: n,
    renderMode: r,
    overlays: [...t.overlays ?? pl(e)],
    abstractionLevel: Math.max(0, Math.floor(t.abstractionLevel ?? 0)),
    abstractionTarget: t.abstractionTarget ?? "subgraph",
    expandedAbstractions: new Set(t.expandedAbstractions ?? []),
    collapsedAbstractions: new Set(t.collapsedAbstractions ?? []),
    abstractionLocked: t.abstractionLocked === !0,
    // Undefined without a timeline: the render then behaves exactly as v0.1.
    phase: mo(e, t.phase)
  };
  let a, s = !1, d, l, p, m, h;
  const g = () => `${o.abstractionLevel}|${o.abstractionTarget}|${[...o.expandedAbstractions].sort().join(",")}|${[...o.collapsedAbstractions].sort().join(",")}`, v = () => {
    const P = g();
    return (h == null ? void 0 : h.projectionKey) !== P && (h = {
      projectionKey: P,
      model: Ws(e, o.abstractionLevel, o.abstractionTarget, o.expandedAbstractions, o.collapsedAbstractions)
    }), h.model;
  }, E = (P) => {
    const T = `${o.view}|${o.requestedView}`;
    if (h && h.model === P && h.layoutKey === T && h.layout) return h.layout;
    const le = qc(P, o, t);
    return h && h.model === P && (h.layoutKey = T, h.layout = le), le;
  };
  let O;
  const H = () => typeof performance < "u" ? performance.now() : Date.now(), C = () => {
    const P = H(), T = v(), le = H();
    cl(T, o.overlays);
    const Se = Mn.get(o.view);
    if (!Se)
      throw T.warnings.push(fe("unknown_base_view", `Unknown view "${o.view}". Registered views: ${Ro().join(", ") || "(none)"}.`, { type: "view", id: o.view })), zt(T), new Error(`Unknown view "${o.view}". Registered views: ${Ro().join(", ") || "(none)"}.`);
    const $e = o.overlays.filter((w) => Kt.has(w)), S = E(T), he = H(), Be = o.phase ? or(T, o.phase) : void 0, Ie = { ...t, baseView: o.requestedView, renderMode: o.renderMode, overlays: o.overlays, abstractionLevel: o.abstractionLevel, abstractionTarget: o.abstractionTarget, phase: o.phase }, B = { baseView: o.requestedView, view: o.view }, W = (o.view === "prototype" ? void 0 : ul(T, S, o.view, $e, Be)) ?? Se({ model: T, layout: S, options: Ie }), Z = H(), k = () => {
      const w = H();
      O = {
        totalMs: w - P,
        projectionMs: le - P,
        layoutMs: he - le,
        viewMs: Z - he,
        domMs: w - Z,
        layoutPhases: pi()
      };
    };
    if (typeof W == "string") {
      const w = hl(
        el(
          fl(ll(W, $e), o.view === "prototype" ? void 0 : o.phase),
          T,
          t.selection
        ),
        o.abstractionLocked
      );
      if (zt(T), Wo(T, t.diagnosticsTarget, B), bn(T, t.selection ?? null, t.inspectorTarget), t.console !== void 0 && yo(T, t.console), t.target && "innerHTML" in t.target) {
        const V = s ? a == null ? void 0 : a.get() : void 0;
        t.target.innerHTML = w, Ho(t.target, o.abstractionLocked), a == null || a.dispose(), a = void 0, s = !1, d == null || d(), d = void 0, l == null || l(), l = void 0, p == null || p(), p = void 0, m == null || m.dispose(), m = void 0, fs(t.target) && (t.interactive !== !1 && (a = _s(t.target, V)), m = vs(t.target)), "addEventListener" in t.target && "dispatchEvent" in t.target && (p = rl(
          t.target,
          (X) => R.collapseAbstraction(X),
          (X) => R.expandAbstraction(X),
          () => o.abstractionLocked
        )), t.inspectorTarget && "addEventListener" in t.target && "dispatchEvent" in t.target && (d = nl(t.target, T, t.inspectorTarget)), t.diagnosticsTarget && "addEventListener" in t.target && "dispatchEvent" in t.target && (l = ol(t.target, T, t.diagnosticsTarget, t.inspectorTarget));
      }
      return k(), { view: o.view, layout: S, model: T, svg: w, handle: void 0 };
    }
    a == null || a.dispose(), a = void 0, m == null || m.dispose(), m = void 0, d == null || d(), d = void 0, l == null || l(), l = void 0, p == null || p(), p = void 0;
    const A = t.target ? W.mount(t.target) : void 0;
    return k(), s = !1, zt(T), Wo(T, t.diagnosticsTarget, B), bn(T, t.selection ?? null, t.inspectorTarget), t.console !== void 0 && yo(T, t.console), { view: o.view, layout: S, model: T, handle: A, svg: void 0 };
  }, _ = v(), R = {
    view: o.view,
    layout: E(_),
    model: _,
    svg: void 0,
    handle: void 0,
    setBaseView(P) {
      o.requestedView = P, o.view = o.renderMode === "3d" || o.renderMode === "isometric" ? "3d" : P, oe(C());
    },
    setRenderMode(P) {
      o.renderMode = P, o.view = P === "3d" || P === "isometric" ? "3d" : o.requestedView, oe(C());
    },
    setOverlays(P) {
      o.overlays = [...P], s = !0, oe(C());
    },
    setAbstractionLevel(P) {
      o.abstractionLevel = Math.max(0, Math.floor(P)), s = !0, oe(C());
    },
    setAbstractionTarget(P) {
      o.abstractionTarget = P, o.expandedAbstractions.clear(), o.collapsedAbstractions.clear(), s = !0, oe(C());
    },
    collapseAbstraction(P) {
      o.expandedAbstractions.delete(P), o.collapsedAbstractions.add(P), s = !0, oe(C());
    },
    expandAbstraction(P) {
      o.collapsedAbstractions.delete(P), o.expandedAbstractions.add(P), s = !0, oe(C());
    },
    toggleAbstraction(P) {
      o.collapsedAbstractions.has(P) ? R.expandAbstraction(P) : R.collapseAbstraction(P);
    },
    setAbstractionLocked(P) {
      o.abstractionLocked = P, Ho(t.target, P);
    },
    isAbstractionLocked() {
      return o.abstractionLocked;
    },
    addOverlay(P) {
      o.overlays.includes(P) || (o.overlays = [...o.overlays, P]), s = !0, oe(C());
    },
    removeOverlay(P) {
      o.overlays = o.overlays.filter((T) => T !== P), s = !0, oe(C());
    },
    toggleOverlay(P) {
      o.overlays = o.overlays.includes(P) ? o.overlays.filter((T) => T !== P) : [...o.overlays, P], s = !0, oe(C());
    },
    setPhase(P) {
      const T = mo(e, P);
      T === void 0 || T === o.phase || (o.phase = T, s = !0, oe(C()));
    },
    getPhase() {
      return o.phase ?? null;
    },
    listPhases() {
      return nr(e).map((P) => ({ ...P }));
    },
    fit() {
      a == null || a.fit();
    },
    reset() {
      a == null || a.reset();
    },
    async exportPng(P) {
      var le;
      if ((le = R.handle) != null && le.exportPng) return await R.handle.exportPng(P);
      const T = R.svg ?? Uc(t.target);
      if (!T) throw new Error("No exportable ArchMap render is available.");
      return await Zc(T, P);
    },
    async downloadPng(P = "archmap.png", T) {
      const le = await R.exportPng(T);
      await Fo(le, P, "png");
    },
    exportSvg() {
      if (!R.svg)
        throw new Error("SVG export is only available for SVG-backed 2D views.");
      return R.svg;
    },
    async downloadSvg(P = "archmap.svg") {
      if (typeof Blob > "u") throw new Error("SVG download requires Blob support.");
      const T = R.exportSvg();
      await Fo(new Blob([T], { type: "image/svg+xml;charset=utf-8" }), P, "svg");
    },
    setScenario(P) {
      var T, le;
      (le = (T = R.handle) == null ? void 0 : T.setScenario) == null || le.call(T, P);
    },
    getScenario() {
      var P, T;
      return ((T = (P = R.handle) == null ? void 0 : P.getScenario) == null ? void 0 : T.call(P)) ?? null;
    },
    goToScreen(P) {
      var T, le;
      (le = (T = R.handle) == null ? void 0 : T.goToScreen) == null || le.call(T, P);
    },
    getCurrentScreen() {
      var P, T;
      return ((T = (P = R.handle) == null ? void 0 : P.getCurrentScreen) == null ? void 0 : T.call(P)) ?? null;
    },
    next() {
      var P, T;
      (T = (P = R.handle) == null ? void 0 : P.next) == null || T.call(P);
    },
    back() {
      var P, T;
      (T = (P = R.handle) == null ? void 0 : P.back) == null || T.call(P);
    },
    toggleHotspots(P) {
      var T, le;
      (le = (T = R.handle) == null ? void 0 : T.toggleHotspots) == null || le.call(T, P);
    },
    destroy() {
      var P;
      a == null || a.dispose(), a = void 0, d == null || d(), d = void 0, l == null || l(), l = void 0, p == null || p(), p = void 0, m == null || m.dispose(), m = void 0, (P = R.handle) == null || P.dispose(), R.handle = void 0, R.svg = void 0, t.target && "innerHTML" in t.target && (t.target.innerHTML = "");
    }
  }, oe = (P) => {
    var T;
    (T = R.handle) == null || T.dispose(), R.view = P.view, R.layout = P.layout, R.model = P.model, R.svg = P.svg, R.handle = P.handle, R.timings = O;
  };
  return oe(C()), R;
}
function gl(e) {
  return (e ?? "").split(",").map((t) => t.trim()).filter(Boolean);
}
function Dn(e) {
  var t, n, r, o, a;
  return {
    baseView: e.getAttribute("base-view") ?? void 0,
    renderMode: e.getAttribute("render-mode") ?? "2d",
    overlays: gl(e.getAttribute("overlays")),
    abstractionLevel: Number(e.getAttribute("abstraction-level") ?? 0) || 0,
    abstractionTarget: e.getAttribute("abstraction-target") === "zone" ? "zone" : "subgraph",
    width: e.getAttribute("width") ?? "100%",
    height: e.getAttribute("height") ?? "600px",
    src: e.getAttribute("src") ?? void 0,
    diagnostics: e.getAttribute("diagnostics") === "true" || ((t = e.hasAttribute) == null ? void 0 : t.call(e, "diagnostics")) === !0,
    diagnosticsTarget: e.getAttribute("diagnostics-target") ?? void 0,
    inspector: e.getAttribute("inspector") === "true" || ((n = e.hasAttribute) == null ? void 0 : n.call(e, "inspector")) === !0,
    inspectorTarget: e.getAttribute("inspector-target") ?? void 0,
    fallbackToInline: ((r = e.hasAttribute) == null ? void 0 : r.call(e, "fallback-to-inline")) === !0,
    consoleReport: e.getAttribute("console") !== "false",
    controls: e.getAttribute("controls") === "true" || ((o = e.hasAttribute) == null ? void 0 : o.call(e, "controls")) === !0,
    scenario: e.getAttribute("scenario") ?? void 0,
    showHotspots: e.getAttribute("show-hotspots") === "true" || ((a = e.hasAttribute) == null ? void 0 : a.call(e, "show-hotspots")) === !0,
    phase: e.getAttribute("phase") ?? void 0
  };
}
const ml = ["overview", "layer", "prototype"], yl = {
  overview: "Overview",
  layer: "Layer",
  prototype: "Prototype"
}, bl = ["2d", "3d"];
async function xl(e, t = fetch) {
  const n = await t(e);
  if (!n.ok) throw new Error(`HTTP ${n.status}`);
  return n.text();
}
function vl() {
  if (typeof customElements > "u" || typeof HTMLElement > "u" || customElements.get("archmap-viewer")) return;
  class e extends HTMLElement {
    constructor() {
      super(...arguments), this.source = "", this.loadVersion = 0, this.loadingSince = 0, this.loadingHideTimer = 0;
    }
    static get observedAttributes() {
      return ["base-view", "render-mode", "overlays", "abstraction-level", "abstraction-target", "width", "height", "src", "diagnostics", "diagnostics-target", "inspector", "inspector-target", "fallback-to-inline", "console", "controls", "scenario", "show-hotspots", "phase"];
    }
    connectedCallback() {
      this.source || (this.source = this.textContent ?? ""), this.renderSource();
    }
    disconnectedCallback() {
      var n, r;
      (n = this.result) == null || n.destroy(), this.result = void 0, (r = this.detachPrototypeRenderState) == null || r.call(this), this.detachPrototypeRenderState = void 0;
    }
    attributeChangedCallback(n) {
      if (!this.isConnected) return;
      if (!this.result) {
        this.renderSource();
        return;
      }
      const r = Dn(this);
      n === "base-view" && r.baseView ? this.runWithLoading(() => {
        var o;
        return (o = this.result) == null ? void 0 : o.setBaseView(r.baseView);
      }) : n === "render-mode" ? this.runWithLoading(() => {
        var o;
        return (o = this.result) == null ? void 0 : o.setRenderMode(r.renderMode);
      }) : n === "overlays" ? this.runWithLoading(() => {
        var o;
        return (o = this.result) == null ? void 0 : o.setOverlays(r.overlays);
      }) : n === "abstraction-level" ? this.runWithLoading(() => {
        var o;
        return (o = this.result) == null ? void 0 : o.setAbstractionLevel(r.abstractionLevel);
      }) : n === "abstraction-target" ? this.runWithLoading(() => {
        var o;
        return (o = this.result) == null ? void 0 : o.setAbstractionTarget(r.abstractionTarget);
      }) : n === "scenario" && r.scenario ? this.runWithLoading(() => {
        var o, a;
        return (a = (o = this.result) == null ? void 0 : o.setScenario) == null ? void 0 : a.call(o, r.scenario);
      }) : n === "phase" ? this.runWithLoading(() => {
        var o;
        return (o = this.result) == null ? void 0 : o.setPhase(r.phase ?? null);
      }) : n === "show-hotspots" ? this.runWithLoading(() => {
        var o, a;
        return (a = (o = this.result) == null ? void 0 : o.toggleHotspots) == null ? void 0 : a.call(o, r.showHotspots);
      }) : n === "width" || n === "height" ? this.applyFrameStyle() : this.renderSource();
    }
    ensureContainer() {
      if (this.container) return this.container;
      this.innerHTML = "";
      const n = document.createElement("div");
      return n.className = "archmap-viewer-frame", this.appendChild(n), this.container = n, n;
    }
    ensureLoadingPanel() {
      var o;
      if (this.ensureContainer(), (o = this.loadingPanel) != null && o.isConnected) return this.loadingPanel;
      const n = document.createElement("div");
      n.className = "archmap-viewer-loading", n.innerHTML = '<span class="archmap-loading-spinner" aria-hidden="true"></span><span>Rendering</span>', n.style.cssText = "position:absolute;inset:0;display:none;align-items:center;justify-content:center;gap:10px;background:rgba(248,250,252,0.62);backdrop-filter:blur(1px);color:#334155;font:700 13px system-ui,sans-serif;z-index:20;pointer-events:none;";
      const r = n.querySelector(".archmap-loading-spinner");
      return r && (r.style.cssText = "width:22px;height:22px;border-radius:999px;border:3px solid rgba(100,116,139,0.25);border-top-color:#2563eb;animation:archmap-spin 0.75s linear infinite;"), this.appendChild(n), this.loadingPanel = n, n;
    }
    ensureLoadingStyle() {
      const n = this.ownerDocument;
      if (n.getElementById("archmap-viewer-loading-style")) return;
      const r = n.createElement("style");
      r.id = "archmap-viewer-loading-style", r.textContent = "@keyframes archmap-spin{to{transform:rotate(360deg)}}", n.head.appendChild(r);
    }
    showLoading() {
      clearTimeout(this.loadingHideTimer), this.loadingSince = performance.now(), this.ensureLoadingStyle();
      const n = this.ensureLoadingPanel();
      n.style.display = "flex";
    }
    hideLoading() {
      const n = Math.max(0, 220 - (performance.now() - this.loadingSince));
      clearTimeout(this.loadingHideTimer), this.loadingHideTimer = window.setTimeout(() => {
        this.loadingPanel && (this.loadingPanel.style.display = "none");
      }, n);
    }
    runWithLoading(n) {
      this.showLoading(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          var r;
          try {
            n();
          } finally {
            if ((r = this.container) != null && r.querySelector(".archmap-prototype-flow-loading")) return;
            requestAnimationFrame(() => this.hideLoading());
          }
        });
      });
    }
    ensureDiagnosticsPanel() {
      if (this.diagnosticsPanel) return this.diagnosticsPanel;
      const n = document.createElement("div");
      return n.className = "archmap-viewer-diagnostics", this.appendChild(n), this.diagnosticsPanel = n, n;
    }
    ensureInspectorPanel() {
      if (this.inspectorPanel) return this.inspectorPanel;
      const n = document.createElement("div");
      return n.className = "archmap-viewer-inspector", this.appendChild(n), this.inspectorPanel = n, n;
    }
    applyFrameStyle() {
      const n = Dn(this);
      this.style.display = this.style.display || "block", this.style.position = this.style.position || "relative", this.style.width = n.width, this.style.height = n.height;
      const r = this.ensureContainer();
      r.style.width = "100%", r.style.height = "100%", r.style.overflow = "auto";
    }
    diagnosticsTarget(n) {
      return n.diagnosticsTarget ? document.querySelector(n.diagnosticsTarget) ?? void 0 : n.diagnostics ? this.ensureDiagnosticsPanel() : void 0;
    }
    inspectorTarget(n) {
      return n.inspectorTarget ? document.querySelector(n.inspectorTarget) ?? void 0 : n.inspector ? this.ensureInspectorPanel() : void 0;
    }
    renderModel(n, r) {
      var s, d, l, p;
      this.applyFrameStyle(), (s = this.result) == null || s.destroy(), (d = this.detachPrototypeRenderState) == null || d.call(this), this.detachPrototypeRenderState = void 0;
      const o = this.ensureContainer(), a = (m) => {
        var g;
        const h = (g = m.detail) == null ? void 0 : g.state;
        h === "loading" && this.showLoading(), h === "ready" && this.hideLoading();
      };
      o.addEventListener("archmap:prototype-render-state", a), this.detachPrototypeRenderState = () => o.removeEventListener("archmap:prototype-render-state", a), this.result = Jn(n, {
        baseView: r.baseView,
        renderMode: r.renderMode,
        overlays: r.overlays,
        abstractionLevel: r.abstractionLevel,
        abstractionTarget: r.abstractionTarget,
        target: o,
        diagnosticsTarget: this.diagnosticsTarget(r),
        inspectorTarget: this.inspectorTarget(r),
        console: r.consoleReport,
        scenario: r.scenario,
        showHotspots: r.showHotspots,
        phase: r.phase
      }), r.controls ? this.renderControls(r) : ((l = this.controlsHandle) == null || l.destroy(), (p = this.controlsHost) == null || p.remove(), this.controlsHandle = void 0, this.controlsHost = void 0);
    }
    /** Controls toolbar: exclusive view/mode radios, additive overlay tags, fit/reset,
     * diagnostics indicator (spec 03 §7). */
    renderControls(n) {
      var p, m;
      const r = this.result;
      if (!r) return;
      let o = !1;
      const a = r.listPhases();
      let s = {
        baseView: n.baseView ?? "overview",
        renderMode: n.renderMode,
        overlays: [...n.overlays],
        abstractionLocked: r.isAbstractionLocked(),
        phase: r.getPhase() ?? void 0
      };
      const d = () => {
        var h;
        (h = this.controlsHandle) == null || h.setState(s);
      }, l = document.createElement("div");
      l.className = "archmap-viewer-controls", l.style.cssText = "border-bottom:1px solid #d4dae6;background:#f7f9fc;padding:8px 10px;", (p = this.controlsHandle) == null || p.destroy(), (m = this.controlsHost) == null || m.remove(), this.controlsHandle = Ls({
        target: l,
        views: ml.map((h) => ({ value: h, label: yl[h] })),
        renderModes: bl.map((h) => ({ value: h, label: h === "3d" ? "3D" : h.toUpperCase() })),
        overlays: [...Kt].map((h) => ({ value: h, label: h })),
        timeline: a.length > 0 ? { phases: a.map((h) => ({ value: h.id, label: h.label ?? h.id })) } : void 0,
        actions: ["toggleSize", "fit", "lock", "download", "fullscreen"],
        state: {
          ...s
        },
        names: {
          baseView: `archmap-base-view-${Math.random().toString(36).slice(2)}`,
          renderMode: `archmap-render-mode-${Math.random().toString(36).slice(2)}`,
          overlay: `archmap-overlay-${Math.random().toString(36).slice(2)}`
        },
        onChange: (h, g) => {
          this.runWithLoading(() => {
            g.kind === "baseView" && (r.setBaseView(g.value), s = { ...s, baseView: g.value }), g.kind === "renderMode" && (r.setRenderMode(g.value), s = { ...s, renderMode: g.value }), g.kind === "overlay" && (g.checked ? r.addOverlay(g.value) : r.removeOverlay(g.value), s = {
              ...s,
              overlays: g.checked ? [.../* @__PURE__ */ new Set([...s.overlays, g.value])] : s.overlays.filter((v) => v !== g.value)
            }), g.kind === "phase" && (r.setPhase(g.value), s = { ...s, phase: r.getPhase() ?? void 0 }), d();
          });
        },
        onAction: (h) => {
          var g;
          if (h === "fit") {
            o ? (r.reset(), o = !1) : (r.fit(), o = !0);
            return;
          }
          if (h === "lock") {
            r.setAbstractionLocked(!r.isAbstractionLocked()), s = { ...s, abstractionLocked: r.isAbstractionLocked() }, d();
            return;
          }
          if (h === "download") {
            r.downloadPng("archmap.png").catch((v) => {
              console.error("ArchMap PNG export failed.", v);
            });
            return;
          }
          h === "fullscreen" && (document.fullscreenElement === this ? (g = document.exitFullscreen) == null || g.call(document) : this.requestFullscreen && this.requestFullscreen(), requestAnimationFrame(() => r.fit()));
        }
      }), this.controlsHandle.element.style.position = "static", this.controlsHandle.element.style.width = "auto", this.controlsHandle.element.style.marginBottom = "0", this.controlsHost = l, this.insertBefore(l, this.firstChild);
    }
    renderSourceFailure(n, r, o) {
      const a = o.fallbackToInline ? this.source.trim() : "", s = mn(a || "graph LR"), d = r instanceof Error ? r.message : String(r);
      s.errors.push(fe("src_fetch_failed", `External ArchMap source "${n}" failed to load: ${d}.`, { type: "view", id: n })), zt(s), this.renderModel(s, o);
    }
    async renderSource() {
      const n = ++this.loadVersion, r = Dn(this);
      this.showLoading();
      let o = this.source.trim();
      try {
        if (r.src && (o = await xl(r.src)), n !== this.loadVersion || !o) return;
        this.renderModel(mn(o), r);
      } catch (a) {
        if (n === this.loadVersion && r.src) this.renderSourceFailure(r.src, a, r);
        else if (n === this.loadVersion) throw a;
      } finally {
        n === this.loadVersion && requestAnimationFrame(() => this.hideLoading());
      }
    }
  }
  customElements.define("archmap-viewer", e);
}
function id(e = {}) {
  if (typeof document > "u") return;
  e.defineCustomElement !== !1 && vl();
  const t = e.selector ?? "pre.archmap, code.language-archmap, .archmap-src", n = e.defaultView ?? "overview", r = () => {
    const o = Array.from(document.querySelectorAll(t));
    for (const a of o) {
      const s = a.textContent ?? "", d = ga(s), l = d.length > 0 ? d[0] : s;
      if (l.trim() === "") continue;
      const p = mn(l), m = document.createElement("div");
      m.className = "archmap-container", a.replaceWith(m);
      try {
        Jn(p, { view: n, target: m });
      } catch (h) {
        m.textContent = `ArchMap render error: ${h.message}`;
      }
    }
  };
  e.startOnLoad !== !1 && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", r, { once: !0 }) : r());
}
const wl = 6, _l = 10, kl = 8, Ml = 4, Sl = 0.5;
function Kn(e) {
  return e.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
}
function $t(e, t) {
  const n = e.match(new RegExp(`\\b${t}="([^"]*)"`));
  return n ? Kn(n[1]) : void 0;
}
function hn(e) {
  if (e === void 0) return;
  const t = Number(e);
  return Number.isFinite(t) ? t : void 0;
}
function Al(e) {
  return [...e.matchAll(/[ML]\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)].map((t) => ({ x: Number(t[1]), y: Number(t[2]) })).filter((t) => Number.isFinite(t.x) && Number.isFinite(t.y));
}
function El(e, t, n) {
  const r = [];
  let o;
  for (const a of e.matchAll(/([ML])\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)) {
    const s = a[1], d = { x: Number(a[2]), y: Number(a[3]) };
    !Number.isFinite(d.x) || !Number.isFinite(d.y) || (s === "L" && o && (Math.abs(o.y - d.y) <= n && Math.abs(o.x - d.x) > n ? r.push({
      edgeId: t,
      orient: "h",
      lane: o.y,
      start: Math.min(o.x, d.x),
      end: Math.max(o.x, d.x)
    }) : Math.abs(o.x - d.x) <= n && Math.abs(o.y - d.y) > n && r.push({
      edgeId: t,
      orient: "v",
      lane: o.x,
      start: Math.min(o.y, d.y),
      end: Math.max(o.y, d.y)
    })), o = d);
  }
  return r;
}
function Cl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.matchAll(/<g class="archmap-node[^"]*"([^>]*)>/g)) {
    const r = n[1], o = $t(r, "data-id"), a = hn($t(r, "data-x")), s = hn($t(r, "data-y")), d = hn($t(r, "data-w")), l = hn($t(r, "data-h"));
    o && a !== void 0 && s !== void 0 && d !== void 0 && l !== void 0 && t.set(o, { id: o, x: a, y: s, w: d, h: l });
  }
  return t;
}
function Il(e, t) {
  const n = [], r = /<g class="[^"]*(?:archmap-edge|archmap-overlay-edge)[^"]*"([^>]*)>([\s\S]*?)<\/g>/g;
  for (const o of e.matchAll(r)) {
    const a = o[1], s = $t(a, "data-id"), d = $t(a, "data-from"), l = $t(a, "data-to"), p = o[2].match(/<path class="archmap-edge-path" d="([^"]*)"/);
    if (!s || !d || !l || !p) continue;
    const m = Al(Kn(p[1]));
    if (m.length < 2) continue;
    const h = El(Kn(p[1]), s, t), g = d < l ? `${d}	${l}` : `${l}	${d}`;
    n.push({ id: s, from: d, to: l, points: m, segments: h, reciprocalKey: g });
  }
  return n;
}
function kn(e, t) {
  return [
    { side: "left", distance: Math.abs(t.x - e.x) },
    { side: "right", distance: Math.abs(t.x - (e.x + e.w)) },
    { side: "top", distance: Math.abs(t.y - e.y) },
    { side: "bottom", distance: Math.abs(t.y - (e.y + e.h)) }
  ].sort((r, o) => r.distance - o.distance)[0].side;
}
function Vo(e, t) {
  return e === "left" || e === "right" ? t.y : t.x;
}
function Ll(e, t, n) {
  const r = [];
  for (const o of e) {
    const a = t.get(o.from), s = t.get(o.to);
    if (!a || !s) {
      n.push({
        kind: "missing-node",
        message: `Edge "${o.id}" references a node that was not rendered.`,
        edgeIds: [o.id],
        nodeId: a ? o.to : o.from
      });
      continue;
    }
    const d = o.points[0], l = o.points[o.points.length - 1], p = kn(a, d), m = kn(s, l);
    r.push({
      edgeId: o.id,
      nodeId: o.from,
      otherNodeId: o.to,
      point: d,
      side: p,
      axisValue: Vo(p, d),
      reciprocalKey: o.reciprocalKey
    }), r.push({
      edgeId: o.id,
      nodeId: o.to,
      otherNodeId: o.from,
      point: l,
      side: m,
      axisValue: Vo(m, l),
      reciprocalKey: o.reciprocalKey
    });
  }
  return r;
}
function $l(e, t, n) {
  return Math.abs(e.x - t.x) <= n && Math.abs(e.y - t.y) <= n;
}
function qo(e, t) {
  return e.reciprocalKey === t.reciprocalKey && e.otherNodeId === t.otherNodeId && e.edgeId !== t.edgeId;
}
function zl(e, t, n) {
  const r = [], o = /* @__PURE__ */ new Map();
  for (const a of e)
    (o.get(a.nodeId) ?? (o.set(a.nodeId, []), o.get(a.nodeId))).push(a);
  for (const [a, s] of o) {
    for (let l = 0; l < s.length; l++)
      for (let p = l + 1; p < s.length; p++) {
        const m = s[l], h = s[p];
        $l(m.point, h.point, n) && !qo(m, h) && r.push({
          kind: "exact-endpoint-overlap",
          message: `Node "${a}" has overlapping endpoints for "${m.edgeId}" and "${h.edgeId}".`,
          edgeIds: [m.edgeId, h.edgeId],
          nodeId: a,
          side: m.side === h.side ? m.side : void 0
        });
      }
    const d = /* @__PURE__ */ new Map();
    for (const l of s)
      (d.get(l.side) ?? (d.set(l.side, []), d.get(l.side))).push(l);
    for (const [l, p] of d) {
      p.sort((m, h) => m.axisValue - h.axisValue || m.edgeId.localeCompare(h.edgeId));
      for (let m = 1; m < p.length; m++) {
        const h = p[m - 1], g = p[m], v = Math.abs(g.axisValue - h.axisValue);
        v + n < t && !qo(h, g) && r.push({
          kind: "port-gap",
          message: `Node "${a}" has endpoints on ${l} closer than ${t}px.`,
          edgeIds: [h.edgeId, g.edgeId],
          nodeId: a,
          side: l,
          value: v
        });
      }
    }
  }
  return r;
}
function Pl(e, t, n) {
  const r = [], o = e.flatMap((a) => a.segments);
  for (let a = 0; a < o.length; a++)
    for (let s = a + 1; s < o.length; s++) {
      const d = o[a], l = o[s];
      if (d.edgeId === l.edgeId || d.orient !== l.orient || Math.abs(d.lane - l.lane) > n) continue;
      const p = Math.min(d.end, l.end) - Math.max(d.start, l.start);
      p > t && r.push({
        kind: "segment-overlap",
        message: `Edges "${d.edgeId}" and "${l.edgeId}" overlap for ${p.toFixed(1)}px.`,
        edgeIds: [d.edgeId, l.edgeId],
        overlap: p
      });
    }
  return r;
}
function Tl(e, t, n) {
  return t.x > e.x - n && t.x < e.x + e.w + n && t.y > e.y - n && t.y < e.y + e.h + n;
}
function Bl(e, t, n) {
  const r = [];
  for (const o of e)
    for (const a of o.segments) {
      const s = a.end - a.start, d = Math.max(2, Math.ceil(s / 6));
      for (const l of t.values()) {
        if (l.id === o.from || l.id === o.to) continue;
        let p = !1;
        for (let m = 1; m < d; m++) {
          const h = m / d, g = a.orient === "h" ? { x: a.start + s * h, y: a.lane } : { x: a.lane, y: a.start + s * h };
          if (Tl(l, g, n)) {
            p = !0;
            break;
          }
        }
        p && r.push({
          kind: "component-intersection",
          message: `Edge "${o.id}" passes through component region "${l.id}".`,
          edgeIds: [o.id],
          nodeId: l.id
        });
      }
    }
  return r;
}
function Uo(e, t, n, r) {
  return e === "left" || e === "right" ? Math.abs(t.y - n.y) <= r : Math.abs(t.x - n.x) <= r;
}
function Yo(e, t) {
  return Math.abs(e.x - t.x) + Math.abs(e.y - t.y);
}
function Ko(e, t, n, r) {
  return e === "left" ? n.x <= t.x + r : e === "right" ? n.x >= t.x - r : e === "top" ? n.y <= t.y + r : n.y >= t.y - r;
}
function Ol(e, t, n, r) {
  const o = [];
  for (const a of e) {
    const s = t.get(a.from), d = t.get(a.to);
    if (!s || !d || a.points.length < 2) continue;
    const l = a.points[0], p = a.points[1], m = kn(s, l), h = Yo(l, p);
    (!Uo(m, l, p, n) || !Ko(m, l, p, n) || h + n < r) && o.push({
      kind: "endpoint-incidence",
      message: `Edge "${a.id}" does not leave source "${a.from}" perpendicular and outward from its ${m} side.`,
      edgeIds: [a.id],
      nodeId: a.from,
      side: m,
      value: h
    });
    const g = a.points[a.points.length - 1], v = a.points[a.points.length - 2], E = kn(d, g), O = Yo(g, v);
    (!Uo(E, g, v, n) || !Ko(E, g, v, n) || O + n < r) && o.push({
      kind: "endpoint-incidence",
      message: `Edge "${a.id}" does not enter target "${a.to}" perpendicular and outward from its ${E} side.`,
      edgeIds: [a.id],
      nodeId: a.to,
      side: E,
      value: O
    });
  }
  return o;
}
function ad(e, t = {}) {
  const n = t.minPortGap ?? wl, r = t.minEndpointStub ?? _l, o = t.overlapThreshold ?? kl, a = t.componentPadding ?? Ml, s = t.tolerance ?? Sl, d = [], l = Cl(e), p = Il(e, s), m = Ll(p, l, d);
  return d.push(...zl(m, n, s)), d.push(...Pl(p, o, s)), d.push(...Bl(p, l, a)), d.push(...Ol(p, l, s, r)), d;
}
function sd(e = {}) {
  let t = "", n, r, o = !1, a = !1, s = !1, d;
  const l = new TextDecoder(), p = Math.max(0, e.debounceMs ?? 120), m = () => {
    d !== void 0 && clearTimeout(d), d = void 0;
  }, h = () => {
    if (m(), p === 0) {
      g();
      return;
    }
    d = setTimeout(() => {
      d = void 0, g();
    }, p);
  }, g = () => {
    var v, E, O;
    if (s || (m(), !o && r)) return r;
    o = !1;
    try {
      const H = mn(t);
      (v = e.onModel) == null || v.call(e, H), r == null || r.destroy();
      const C = Jn(H, {
        ...e.renderOptions,
        target: e.target
      });
      return n = H, r = C, (E = e.onResult) == null || E.call(e, C), C;
    } catch (H) {
      if ((O = e.onError) == null || O.call(e, H), !e.onError) throw H;
      return r;
    }
  };
  return {
    write(v) {
      if (a) throw new Error("Cannot write to a closed ArchMap stream.");
      s || (t += typeof v == "string" ? v : l.decode(v, { stream: !0 }), o = !0, h());
    },
    flush: g,
    async close() {
      return s ? r : (a = !0, t += l.decode(), g());
    },
    abort() {
      s = !0, a = !0, m(), r == null || r.destroy(), r = void 0;
    },
    async pipe(v) {
      const E = v.getReader();
      try {
        for (; !s; ) {
          const O = await E.read();
          if (O.done) break;
          this.write(O.value);
        }
        return await this.close();
      } finally {
        E.releaseLock();
      }
    },
    getSource() {
      return t;
    },
    getModel() {
      return n;
    },
    getResult() {
      return r;
    }
  };
}
const bt = (e) => e.trim(), cd = "release-checkout", Nl = [
  {
    id: "release-checkout",
    title: "Checkout release slice",
    category: "Product / screenflow",
    description: "Small checkout system that exercises Overview, Layer, Prototype, and every add-info overlay.",
    recommendation: {
      baseView: "overview",
      renderMode: "2d",
      overlays: ["subgraph", "zone", "auth", "dataflow", "boundary", "permission", "validation"]
    },
    source: bt(`
graph LR
  subgraph ShopperJourney
    Home[Home]
    Login[Login]
    Checkout[Checkout]
    Complete[Complete]
  end

  Home -->|start| Login
  Login -->|submit| Checkout
  Checkout -->|place order| APIGW[Order API]
  APIGW -->|write order| OrdersDB[(Orders DB)]
  APIGW -->|open payment| Payment[Payment Provider]
  Payment -->|success| Complete
  FirebaseAuth[Firebase Auth] -->|issues token| Login
  APIGW -->|metrics| Monitor[Ops Monitor]
---
mode: screenflow
title: "Release sample: checkout flow"
description: "Lightweight sample covering Overview, Layer, Prototype, and all Add info overlays."
nodes:
  Home:
    zone: web
    layer: client
    kind: page
    frame: { device: desktop, width: 960, height: 640 }
  Login:
    zone: web
    layer: client
    kind: form
    frame: { device: desktop, width: 960, height: 640 }
  Checkout:
    zone: web
    layer: client
    kind: form
    frame: { device: desktop, width: 960, height: 640 }
  Complete:
    zone: web
    layer: client
    kind: completion_screen
    frame: { device: desktop, width: 960, height: 640 }
  FirebaseAuth:
    zone: identity
    layer: identity
    kind: identity_provider
    provider: firebase
  APIGW:
    zone: backend
    layer: edge
    kind: api_gateway
    provider: gcp
    principal: order-api-sa
  OrdersDB:
    zone: backend
    layer: data
    kind: relational_database
    provider: gcp
  Payment:
    zone: external_payment
    layer: external
    kind: external_page
    provider: stripe
    frame: { device: webview, width: 960, height: 640 }
  Monitor:
    zone: operations
    layer: operations
    kind: monitoring
    provider: datadog
edges:
  Home->Login:
    flow: navigate
    trigger: click
    hotspot: { x: 96, y: 120, width: 320, height: 160 }
  Login->Checkout:
    flow: submit
    trigger: submit
    data: customer_profile
    auth: { token: JWT, issuer: FirebaseAuth, validatedBy: APIGW }
    hotspot: { x: 560, y: 440, width: 280, height: 64 }
  Checkout->APIGW:
    flow: submit
    trigger: submit
    data: order_request
    auth: { token: JWT, issuer: FirebaseAuth, validatedBy: APIGW }
    boundaryCrossing: true
    hotspot: { x: 560, y: 440, width: 280, height: 64 }
  APIGW->OrdersDB:
    flow: data_access
    trigger: submit
    data: order_request
    principal: order-api-sa
  APIGW->Payment:
    flow: redirect
    trigger: redirect
    data: payment_session
    boundaryCrossing: true
  Payment->Complete:
    flow: success
    trigger: redirect
    data: payment_result
    boundaryCrossing: true
  FirebaseAuth->Login:
    flow: token_issue
    trigger: redirect
    auth: { token: JWT, issuer: FirebaseAuth, recipient: Login }
    boundaryCrossing: true
  APIGW->Monitor:
    flow: telemetry_export
    trigger: auto
    data: ops_event
    boundaryCrossing: true
identities:
  order-api-sa: { kind: service_account, provider: gcp, attachedTo: APIGW }
data:
  customer_profile:
    label: Customer Profile
    classification: personal
    storage: transient
    flows: [Login->Checkout]
  order_request:
    label: Order Request
    classification: confidential
    storage: durable
    storedIn: [OrdersDB]
    flows: [Checkout->APIGW, APIGW->OrdersDB]
  payment_session:
    label: Payment Session
    classification: restricted
    storage: transient
    flows: [APIGW->Payment]
  payment_result:
    label: Payment Result
    classification: restricted
    storage: transient
    flows: [Payment->Complete]
  ops_event:
    label: Operational Event
    classification: internal
    storage: transient
    flows: [APIGW->Monitor]
permissions:
  api_db_writer:
    principal: order-api-sa
    action: write
    resource: OrdersDB
    role: roles/cloudsql.client
zones:
  web:
    label: Web Experience
    kind: client
    contains: [Home, Login, Checkout, Complete]
  identity:
    label: Identity
    kind: identity
    contains: [FirebaseAuth]
  backend:
    label: Backend
    kind: cloud
    contains: [APIGW, OrdersDB]
  external_payment:
    label: External Payment
    kind: partner
    contains: [Payment]
  operations:
    label: Operations
    kind: operations
    contains: [Monitor]
boundaries:
  public_edge:
    label: Public Edge Boundary
    kind: trust_boundary
    contains:
      - zone: web
      - zone: backend
  payment_boundary:
    label: Payment Provider Boundary
    kind: trust_boundary
    contains:
      - zone: external_payment
  operations_boundary:
    label: Operations Boundary
    kind: policy_boundary
    contains:
      - zone: operations
scenarios:
  checkout_happy_path:
    label: Checkout happy path
    start: Home
    steps:
      - Home->Login
      - Login->Checkout
      - Checkout->APIGW
      - APIGW->Payment
      - Payment->Complete
view:
  default:
    base: overview
    overlays: [subgraph, zone, auth, dataflow, boundary, permission, validation]
`)
  },
  {
    id: "saas-control-plane",
    title: "SaaS control plane",
    category: "SaaS architecture",
    description: "Web/admin/API control plane with identity, data, SaaS operations, and permission metadata.",
    recommendation: {
      baseView: "overview",
      renderMode: "2d",
      overlays: ["zone", "auth", "dataflow", "boundary", "permission"]
    },
    source: bt(`
graph LR
  User[User] -->|HTTPS + JWT| Web[Web App]
  Admin[Admin User] -->|admin HTTPS| Console[Admin Console]
  Web -->|HTTPS + JWT| APIGW[API Gateway]
  Console -->|admin HTTPS| APIGW
  FirebaseAuth[Firebase Auth] -->|issues JWT| Web
  APIGW -->|validate JWT| FirebaseAuth
  APIGW -->|HTTPS| App[Cloud Run]
  App -->|SQL| CloudSQL[(Cloud SQL)]
  App -->|publish| PubSub[(Pub/Sub Topic)]
  PubSub -->|message| Worker[Batch Worker]
  Worker -->|write| BigQuery[(BigQuery)]
  Wiz[Wiz] -->|scans| App
  App -->|logs| Datadog[Datadog]
---
title: "SaaS control plane"
nodes:
  User: { zone: client, layer: client, kind: user }
  Admin: { zone: client, layer: client, kind: user, principal: admin-user }
  Web: { zone: client, layer: client, kind: web_app }
  Console: { zone: client, layer: client, kind: admin_console, principal: admin-user }
  FirebaseAuth: { zone: identity, layer: identity, kind: identity_provider, provider: firebase }
  APIGW: { zone: gcp_edge, layer: edge, kind: api_gateway, provider: gcp }
  App: { zone: gcp_runtime, layer: runtime, kind: serverless_service, provider: gcp, principal: app-sa }
  CloudSQL: { zone: gcp_data, layer: data, kind: relational_database, provider: gcp }
  PubSub: { zone: gcp_runtime, layer: messaging, kind: topic, provider: gcp }
  Worker: { zone: gcp_runtime, layer: runtime, kind: batch_job, provider: gcp, principal: worker-sa }
  BigQuery: { zone: gcp_data, layer: data, kind: data_warehouse, provider: gcp }
  Wiz: { zone: saas_ops, layer: operations, kind: monitoring, provider: wiz }
  Datadog: { zone: saas_ops, layer: operations, kind: monitoring, provider: datadog }
edges:
  User->Web:
    flow: request
    auth: { token: JWT, issuer: FirebaseAuth, validatedBy: APIGW }
  Admin->Console:
    flow: admin_operation
    auth: { token: JWT, issuer: FirebaseAuth, validatedBy: APIGW }
  Web->APIGW:
    flow: request
    data: request_context
    auth: { token: JWT, issuer: FirebaseAuth, validatedBy: APIGW }
    boundaryCrossing: true
  Console->APIGW:
    flow: admin_operation
    data: admin_action
    auth: { token: JWT, issuer: FirebaseAuth, validatedBy: APIGW }
    boundaryCrossing: true
  FirebaseAuth->Web:
    flow: token_issue
    auth: { token: JWT, issuer: FirebaseAuth, recipient: Web }
    boundaryCrossing: true
  APIGW->FirebaseAuth:
    flow: token_validate
    auth: { token: JWT, issuer: FirebaseAuth, validatedBy: APIGW }
  APIGW->App:
    flow: request
    data: request_context
  App->CloudSQL:
    flow: data_access
    data: customer_record
    principal: app-sa
  App->PubSub:
    flow: event_publish
    data: job_event
  PubSub->Worker:
    flow: event_subscribe
    data: job_event
  Worker->BigQuery:
    flow: data_write
    data: analytics_event
    principal: worker-sa
  Wiz->App:
    flow: compliance_scan
    boundaryCrossing: true
  App->Datadog:
    flow: telemetry_export
    data: ops_telemetry
    boundaryCrossing: true
identities:
  admin-user: { kind: user, provider: internal, attachedTo: Console }
  app-sa: { kind: service_account, provider: gcp, attachedTo: App }
  worker-sa: { kind: service_account, provider: gcp, attachedTo: Worker }
data:
  request_context: { classification: internal, storage: transient, flows: [Web->APIGW, APIGW->App] }
  admin_action: { classification: confidential, storage: durable, flows: [Console->APIGW] }
  customer_record: { classification: personal, storage: durable, storedIn: [CloudSQL], flows: [App->CloudSQL] }
  job_event: { classification: internal, storage: transient, flows: [App->PubSub, PubSub->Worker] }
  analytics_event: { classification: internal, storage: durable, storedIn: [BigQuery], flows: [Worker->BigQuery] }
  ops_telemetry: { classification: internal, storage: transient, flows: [App->Datadog] }
permissions:
  app_sql: { principal: app-sa, action: connect, resource: CloudSQL, role: roles/cloudsql.client }
  worker_bq: { principal: worker-sa, action: write, resource: BigQuery, role: roles/bigquery.dataEditor }
zones:
  client: { label: Client, kind: client, contains: [User, Admin, Web, Console] }
  identity: { label: Identity, kind: identity, contains: [FirebaseAuth] }
  gcp_edge: { label: GCP Edge, kind: cloud, provider: gcp, contains: [APIGW] }
  gcp_runtime: { label: GCP Runtime, kind: cloud, provider: gcp, contains: [App, PubSub, Worker] }
  gcp_data: { label: GCP Data, kind: cloud, provider: gcp, contains: [CloudSQL, BigQuery] }
  saas_ops: { label: SaaS Ops, kind: saas, contains: [Wiz, Datadog] }
boundaries:
  product_boundary:
    label: Product Boundary
    kind: trust_boundary
    contains:
      - zone: client
      - zone: gcp_edge
      - zone: gcp_runtime
      - zone: gcp_data
  external_ops:
    label: External Operations Boundary
    kind: policy_boundary
    contains:
      - zone: saas_ops
view:
  default:
    base: overview
    overlays: [zone, auth, dataflow, boundary, permission]
`)
  },
  {
    id: "cloud-data-platform",
    title: "Analytics data platform",
    category: "Data platform",
    description: "Batch and streaming analytics stack. Best viewed as a Layer map with dataflow and permission overlays.",
    recommendation: {
      baseView: "layer",
      renderMode: "2d",
      overlays: ["zone", "dataflow", "permission", "boundary"]
    },
    source: bt(`
graph LR
  App[Application] -->|events| Topic[(Pub/Sub)]
  Partner[Partner Feed] -->|SFTP| Landing[(Cloud Storage Landing)]
  Topic -->|stream| Dataflow[Dataflow]
  Landing -->|batch| Dataflow
  Dataflow -->|curated| BigQuery[(BigQuery)]
  Scheduler[Cloud Scheduler] -->|daily trigger| Dataflow
  BigQuery -->|BI query| Looker[BI Dashboard]
  BigQuery -->|export| Archive[(Archive Bucket)]
  Dataflow -->|metrics| Monitoring[Cloud Monitoring]
---
title: "Analytics data platform"
nodes:
  App: { zone: product, layer: client, kind: web_app }
  Partner: { zone: partner, layer: external, kind: external_page }
  Topic: { zone: ingestion, layer: messaging, kind: topic, provider: gcp }
  Landing: { zone: ingestion, layer: data, kind: object_storage, provider: gcp }
  Scheduler: { zone: orchestration, layer: operations, kind: workflow, provider: gcp, principal: scheduler-sa }
  Dataflow: { zone: processing, layer: runtime, kind: workflow, provider: gcp, principal: dataflow-sa }
  BigQuery: { zone: warehouse, layer: data, kind: data_warehouse, provider: gcp }
  Looker: { zone: consumers, layer: client, kind: web_app, provider: gcp }
  Archive: { zone: warehouse, layer: data, kind: object_storage, provider: gcp }
  Monitoring: { zone: operations, layer: operations, kind: monitoring, provider: gcp }
edges:
  App->Topic: { flow: event_publish, data: product_event }
  Partner->Landing: { flow: batch, data: partner_file, boundaryCrossing: true }
  Topic->Dataflow: { flow: event_subscribe, data: product_event }
  Landing->Dataflow: { flow: data_read, data: partner_file, principal: dataflow-sa }
  Scheduler->Dataflow: { flow: admin_operation, principal: scheduler-sa }
  Dataflow->BigQuery: { flow: data_write, data: curated_fact, principal: dataflow-sa }
  BigQuery->Looker: { flow: data_read, data: dashboard_dataset }
  BigQuery->Archive: { flow: replication, data: curated_fact, principal: dataflow-sa }
  Dataflow->Monitoring: { flow: telemetry_export, data: pipeline_metric }
identities:
  dataflow-sa: { kind: service_account, provider: gcp, attachedTo: Dataflow }
  scheduler-sa: { kind: service_account, provider: gcp, attachedTo: Scheduler }
data:
  product_event: { classification: internal, storage: transient, flows: [App->Topic, Topic->Dataflow] }
  partner_file: { classification: confidential, storage: durable, storedIn: [Landing], flows: [Partner->Landing, Landing->Dataflow] }
  curated_fact: { classification: confidential, storage: durable, storedIn: [BigQuery, Archive], flows: [Dataflow->BigQuery, BigQuery->Archive] }
  dashboard_dataset: { classification: internal, storage: transient, flows: [BigQuery->Looker] }
  pipeline_metric: { classification: internal, storage: transient, flows: [Dataflow->Monitoring] }
permissions:
  dataflow_landing_reader: { principal: dataflow-sa, action: read, resource: Landing, role: roles/storage.objectViewer }
  dataflow_bq_writer: { principal: dataflow-sa, action: write, resource: BigQuery, role: roles/bigquery.dataEditor }
  scheduler_invoker: { principal: scheduler-sa, action: invoke, resource: Dataflow, role: roles/dataflow.developer }
zones:
  product: { label: Product Systems, kind: project, contains: [App] }
  partner: { label: External Partner, kind: partner, contains: [Partner] }
  ingestion: { label: Ingestion, kind: project, contains: [Topic, Landing] }
  orchestration: { label: Orchestration, kind: project, contains: [Scheduler] }
  processing: { label: Processing, kind: project, contains: [Dataflow] }
  warehouse: { label: Warehouse, kind: project, contains: [BigQuery, Archive] }
  consumers: { label: Consumers, kind: project, contains: [Looker] }
  operations: { label: Operations, kind: operations, contains: [Monitoring] }
boundaries:
  partner_boundary:
    label: Partner Boundary
    kind: trust_boundary
    contains:
      - zone: partner
view:
  default:
    base: layer
    overlays: [zone, dataflow, permission, boundary]
`)
  },
  {
    id: "multiregion-resilience",
    title: "Multi-region resilience",
    category: "Reliability design",
    description: "Global edge, active-active services, replicated data, and operations telemetry.",
    recommendation: {
      baseView: "overview",
      renderMode: "3d",
      overlays: ["zone", "boundary", "dataflow"]
    },
    source: bt(`
graph LR
  User[External User] -->|HTTPS| DNS[Cloud DNS]
  DNS -->|route| WAF[Cloud Armor WAF]
  WAF -->|HTTPS| LB[Global Load Balancer]
  LB -->|primary| ServiceUS[Service us-central1]
  LB -->|secondary| ServiceEU[Service europe-west1]
  ServiceUS -->|SQL| DBUS[(Primary DB)]
  ServiceEU -->|SQL| DBEU[(Replica DB)]
  DBUS -->|replicate| DBEU
  ServiceUS -->|logs| Ops[Operations]
  ServiceEU -->|logs| Ops
  Ops -->|alert| OnCall[On-call]
---
title: "Multi-region resilience"
nodes:
  User: { zone: internet, layer: client, kind: external_user }
  DNS: { zone: edge, layer: edge, kind: dns, provider: gcp }
  WAF: { zone: edge, layer: edge, kind: waf, provider: gcp }
  LB: { zone: edge, layer: edge, kind: load_balancer, provider: gcp }
  ServiceUS: { zone: us_region, layer: runtime, kind: serverless_service, provider: gcp, principal: service-us-sa }
  ServiceEU: { zone: eu_region, layer: runtime, kind: serverless_service, provider: gcp, principal: service-eu-sa }
  DBUS: { zone: us_region, layer: data, kind: relational_database, provider: gcp }
  DBEU: { zone: eu_region, layer: data, kind: relational_database, provider: gcp }
  Ops: { zone: operations, layer: operations, kind: monitoring, provider: gcp }
  OnCall: { zone: operations, layer: operations, kind: user }
edges:
  User->DNS: { flow: request, data: request_context, boundaryCrossing: true }
  DNS->WAF: { flow: network_route, data: request_context }
  WAF->LB: { flow: request, data: request_context }
  LB->ServiceUS: { flow: request, data: request_context }
  LB->ServiceEU: { flow: request, data: request_context }
  ServiceUS->DBUS: { flow: data_access, data: account_state, principal: service-us-sa }
  ServiceEU->DBEU: { flow: data_access, data: account_state, principal: service-eu-sa }
  DBUS->DBEU: { flow: replication, data: account_state, boundaryCrossing: true }
  ServiceUS->Ops: { flow: telemetry_export, data: service_metric }
  ServiceEU->Ops: { flow: telemetry_export, data: service_metric }
  Ops->OnCall: { flow: message_send, data: incident_signal }
identities:
  service-us-sa: { kind: service_account, provider: gcp, attachedTo: ServiceUS }
  service-eu-sa: { kind: service_account, provider: gcp, attachedTo: ServiceEU }
data:
  request_context: { classification: internal, storage: transient, flows: [User->DNS, DNS->WAF, WAF->LB, LB->ServiceUS, LB->ServiceEU] }
  account_state: { classification: confidential, storage: durable, storedIn: [DBUS, DBEU], flows: [ServiceUS->DBUS, ServiceEU->DBEU, DBUS->DBEU] }
  service_metric: { classification: internal, storage: transient, flows: [ServiceUS->Ops, ServiceEU->Ops] }
  incident_signal: { classification: internal, storage: transient, flows: [Ops->OnCall] }
permissions:
  us_db_access: { principal: service-us-sa, action: connect, resource: DBUS, role: roles/cloudsql.client }
  eu_db_access: { principal: service-eu-sa, action: connect, resource: DBEU, role: roles/cloudsql.client }
zones:
  internet: { label: Internet, kind: internet, contains: [User] }
  edge: { label: Global Edge, kind: cloud, contains: [DNS, WAF, LB] }
  us_region: { label: us-central1, kind: region, contains: [ServiceUS, DBUS] }
  eu_region: { label: europe-west1, kind: region, contains: [ServiceEU, DBEU] }
  operations: { label: Operations, kind: operations, contains: [Ops, OnCall] }
boundaries:
  public_edge: { label: Public Edge, kind: trust_boundary, contains: [zone: internet, zone: edge] }
  regional_boundary: { label: Cross-region Boundary, kind: region_boundary, contains: [zone: us_region, zone: eu_region] }
view:
  default:
    base: overview
    overlays: [zone, boundary, dataflow]
`)
  },
  {
    id: "android-platform-stack",
    title: "Android platform stack",
    category: "Mobile / embedded",
    description: "Android application, framework, native libraries, kernel, and Bluetooth device stack.",
    recommendation: {
      baseView: "layer",
      renderMode: "2d",
      overlays: ["zone", "boundary", "dataflow", "permission"]
    },
    source: bt(`
graph TB
  App[Phone App] -->|binder call| Telephony[Telephony Manager]
  Telephony -->|RIL request| RIL[Radio Interface Layer]
  RIL -->|native socket| RadioDaemon[Radio Daemon]
  RadioDaemon -->|vendor IPC| VendorRIL[Vendor RIL]
  VendorRIL -->|packet service| KernelIP[Linux IP Stack]
  KernelIP -->|driver call| ModemDriver[Packet Driver]
  ModemDriver -->|baseband command| Baseband[Baseband Modem]
  App -->|Bluetooth API| Bluetooth[Bluetooth Framework]
  Bluetooth -->|HCI| BluetoothDriver[Bluetooth Driver]
  BluetoothDriver -->|radio link| Device[BT Device]
---
title: "Android platform stack"
nodes:
  App: { zone: handset, layer: client, kind: android_app, principal: app-uid }
  Telephony: { zone: handset, layer: runtime, kind: mobile_app }
  Bluetooth: { zone: handset, layer: runtime, kind: mobile_app }
  RIL: { zone: handset, layer: runtime, kind: legacy_api }
  RadioDaemon: { zone: handset, layer: runtime, kind: runtime_service, principal: radio-daemon }
  VendorRIL: { zone: handset, layer: runtime, kind: legacy_api }
  KernelIP: { zone: kernel, layer: network, kind: network_boundary }
  ModemDriver: { zone: kernel, layer: network, kind: legacy_api }
  BluetoothDriver: { zone: kernel, layer: network, kind: legacy_api }
  Baseband: { zone: baseband, layer: external, kind: external_page }
  Device: { zone: peripherals, layer: external, kind: external_page }
edges:
  App->Telephony: { flow: request, data: call_control, principal: app-uid }
  Telephony->RIL: { flow: request, data: call_control }
  RIL->RadioDaemon: { flow: request, data: radio_command }
  RadioDaemon->VendorRIL: { flow: request, data: radio_command, principal: radio-daemon }
  VendorRIL->KernelIP: { flow: network_route, data: packet_service, boundaryCrossing: true }
  KernelIP->ModemDriver: { flow: request, data: packet_service }
  ModemDriver->Baseband: { flow: request, data: modem_command, boundaryCrossing: true }
  App->Bluetooth: { flow: request, data: bluetooth_command, principal: app-uid }
  Bluetooth->BluetoothDriver: { flow: request, data: bluetooth_command, boundaryCrossing: true }
  BluetoothDriver->Device: { flow: request, data: radio_packet, boundaryCrossing: true }
identities:
  app-uid: { kind: service_account, provider: android, attachedTo: App }
  radio-daemon: { kind: service_account, provider: android, attachedTo: RadioDaemon }
data:
  call_control: { classification: personal, storage: transient, flows: [App->Telephony, Telephony->RIL] }
  radio_command: { classification: confidential, storage: transient, flows: [RIL->RadioDaemon, RadioDaemon->VendorRIL] }
  packet_service: { classification: confidential, storage: transient, flows: [VendorRIL->KernelIP, KernelIP->ModemDriver] }
  modem_command: { classification: restricted, storage: transient, flows: [ModemDriver->Baseband] }
  bluetooth_command: { classification: personal, storage: transient, flows: [App->Bluetooth, Bluetooth->BluetoothDriver] }
  radio_packet: { classification: personal, storage: transient, flows: [BluetoothDriver->Device] }
permissions:
  app_bluetooth: { principal: app-uid, action: use, resource: Bluetooth, role: android.permission.BLUETOOTH_CONNECT }
  radio_daemon_vendor: { principal: radio-daemon, action: access, resource: VendorRIL, role: radio.uid }
zones:
  handset: { label: Android User Space, kind: client, contains: [App, Telephony, Bluetooth, RIL, RadioDaemon, VendorRIL] }
  kernel: { label: Linux Kernel, kind: network, contains: [KernelIP, ModemDriver, BluetoothDriver] }
  baseband: { label: Baseband, kind: network, contains: [Baseband] }
  peripherals: { label: External Devices, kind: partner, contains: [Device] }
boundaries:
  kernel_boundary: { label: Kernel Boundary, kind: trust_boundary, contains: [zone: kernel] }
  hardware_boundary: { label: Hardware Boundary, kind: network_boundary, contains: [zone: baseband, zone: peripherals] }
view:
  default:
    base: layer
    overlays: [zone, boundary, dataflow, permission]
`)
  },
  {
    id: "cicd-supply-chain",
    title: "CI/CD supply chain",
    category: "DevOps / delivery",
    description: "Repository, build, artifact, scan, deploy, and runtime identity path.",
    recommendation: {
      baseView: "overview",
      renderMode: "2d",
      overlays: ["zone", "dataflow", "permission", "validation", "boundary"]
    },
    source: bt(`
graph LR
  Dev[Developer] -->|push| GitHub[GitHub]
  GitHub -->|webhook| CI[CI Pipeline]
  CI -->|build image| Build[Cloud Build]
  Build -->|push image| Registry[Artifact Registry]
  Registry -->|scan image| Scanner[Security Scanner]
  CI -->|deploy| Deploy[Cloud Deploy]
  Deploy -->|rollout| Service[Cloud Run Service]
  Service -->|pull image| Registry
  Service -->|secrets| Secrets[Secret Manager]
  Service -->|logs| Logging[Cloud Logging]
---
title: "CI/CD supply chain"
nodes:
  Dev: { zone: engineering, layer: client, kind: user }
  GitHub: { zone: vcs, layer: external, kind: repository, provider: github }
  CI: { zone: delivery, layer: operations, kind: ci_cd, principal: ci-sa }
  Build: { zone: delivery, layer: runtime, kind: workflow, provider: gcp, principal: build-sa }
  Registry: { zone: artifacts, layer: data, kind: artifact_registry, provider: gcp }
  Scanner: { zone: security, layer: operations, kind: workflow, provider: gcp }
  Deploy: { zone: delivery, layer: runtime, kind: workflow, provider: gcp, principal: deploy-sa }
  Service: { zone: runtime, layer: runtime, kind: serverless_service, provider: gcp, principal: runtime-sa }
  Secrets: { zone: runtime, layer: data, kind: secret, provider: gcp }
  Logging: { zone: operations, layer: operations, kind: logging, provider: gcp }
edges:
  Dev->GitHub: { flow: deployment, data: source_change, boundaryCrossing: true }
  GitHub->CI: { flow: deployment, data: build_metadata, boundaryCrossing: true }
  CI->Build: { flow: deployment, data: build_metadata, principal: ci-sa }
  Build->Registry: { flow: data_write, data: container_image, principal: build-sa }
  Registry->Scanner: { flow: security_scan, data: container_image }
  CI->Deploy: { flow: deployment, data: release_candidate, principal: ci-sa }
  Deploy->Service: { flow: deployment, data: release_candidate, principal: deploy-sa }
  Service->Registry: { flow: data_read, data: container_image, principal: runtime-sa }
  Service->Secrets: { flow: data_read, data: secret_material, principal: runtime-sa }
  Service->Logging: { flow: logging, data: runtime_log }
identities:
  ci-sa: { kind: service_account, provider: gcp, attachedTo: CI }
  build-sa: { kind: service_account, provider: gcp, attachedTo: Build }
  deploy-sa: { kind: service_account, provider: gcp, attachedTo: Deploy }
  runtime-sa: { kind: service_account, provider: gcp, attachedTo: Service }
data:
  source_change: { classification: internal, storage: durable, flows: [Dev->GitHub] }
  build_metadata: { classification: internal, storage: transient, flows: [GitHub->CI, CI->Build] }
  container_image: { classification: internal, storage: durable, storedIn: [Registry], flows: [Build->Registry, Registry->Scanner, Service->Registry] }
  release_candidate: { classification: internal, storage: transient, flows: [CI->Deploy, Deploy->Service] }
  secret_material: { classification: restricted, storage: durable, storedIn: [Secrets], flows: [Service->Secrets] }
  runtime_log: { classification: internal, storage: transient, flows: [Service->Logging] }
permissions:
  ci_build: { principal: ci-sa, action: invoke, resource: Build, role: roles/cloudbuild.builds.editor }
  build_push: { principal: build-sa, action: write, resource: Registry, role: roles/artifactregistry.writer }
  deploy_rollout: { principal: deploy-sa, action: deploy, resource: Service, role: roles/run.developer }
  runtime_secret: { principal: runtime-sa, action: read, resource: Secrets, role: roles/secretmanager.secretAccessor }
zones:
  engineering: { label: Engineering, kind: client, contains: [Dev] }
  vcs: { label: Source Control, kind: saas, contains: [GitHub] }
  delivery: { label: Delivery Project, kind: project, contains: [CI, Build, Deploy] }
  artifacts: { label: Artifacts, kind: project, contains: [Registry] }
  security: { label: Security, kind: operations, contains: [Scanner] }
  runtime: { label: Runtime, kind: project, contains: [Service, Secrets] }
  operations: { label: Operations, kind: operations, contains: [Logging] }
boundaries:
  external_vcs: { label: External VCS Boundary, kind: trust_boundary, contains: [zone: vcs] }
  runtime_policy: { label: Runtime Policy Boundary, kind: policy_boundary, contains: [zone: runtime] }
view:
  default:
    base: overview
    overlays: [zone, dataflow, permission, validation, boundary]
`)
  },
  {
    id: "iot-edge-telemetry",
    title: "IoT edge telemetry",
    category: "IoT / operations",
    description: "Device telemetry through edge gateway, MQTT, stream processing, alerts, and dashboarding.",
    recommendation: {
      baseView: "overview",
      renderMode: "3d",
      overlays: ["zone", "dataflow", "boundary"]
    },
    source: bt(`
graph LR
  Sensor[Sensor Fleet] -->|MQTT| EdgeGW[Edge Gateway]
  EdgeGW -->|publish| MQTT[(MQTT Topic)]
  MQTT -->|stream| Function[Stream Function]
  Function -->|write| TSDB[(Time Series DB)]
  Function -->|alert| Alerting[Alerting]
  TSDB -->|query| Dashboard[Ops Dashboard]
  Alerting -->|notify| OnCall[On-call]
  EdgeGW -->|health| Monitoring[Monitoring]
---
title: "IoT edge telemetry"
nodes:
  Sensor: { zone: field, layer: external, kind: external_page }
  EdgeGW: { zone: edge_site, layer: edge, kind: reverse_proxy, principal: edge-device }
  MQTT: { zone: cloud_ingest, layer: messaging, kind: topic, provider: gcp }
  Function: { zone: cloud_processing, layer: runtime, kind: function, provider: gcp, principal: function-sa }
  TSDB: { zone: cloud_data, layer: data, kind: nosql_database, provider: gcp }
  Alerting: { zone: operations, layer: operations, kind: alerting, provider: gcp }
  Dashboard: { zone: operations, layer: operations, kind: web_app }
  OnCall: { zone: operations, layer: operations, kind: user }
  Monitoring: { zone: operations, layer: operations, kind: monitoring, provider: gcp }
edges:
  Sensor->EdgeGW: { flow: request, data: raw_signal, boundaryCrossing: true }
  EdgeGW->MQTT: { flow: event_publish, data: telemetry_event, principal: edge-device, boundaryCrossing: true }
  MQTT->Function: { flow: event_subscribe, data: telemetry_event }
  Function->TSDB: { flow: data_write, data: normalized_metric, principal: function-sa }
  Function->Alerting: { flow: event_publish, data: alert_event }
  TSDB->Dashboard: { flow: data_read, data: normalized_metric }
  Alerting->OnCall: { flow: message_send, data: alert_event }
  EdgeGW->Monitoring: { flow: telemetry_export, data: gateway_health, boundaryCrossing: true }
identities:
  edge-device: { kind: service_account, provider: internal, attachedTo: EdgeGW }
  function-sa: { kind: service_account, provider: gcp, attachedTo: Function }
data:
  raw_signal: { classification: internal, storage: transient, flows: [Sensor->EdgeGW] }
  telemetry_event: { classification: internal, storage: transient, flows: [EdgeGW->MQTT, MQTT->Function] }
  normalized_metric: { classification: internal, storage: durable, storedIn: [TSDB], flows: [Function->TSDB, TSDB->Dashboard] }
  alert_event: { classification: internal, storage: transient, flows: [Function->Alerting, Alerting->OnCall] }
  gateway_health: { classification: internal, storage: transient, flows: [EdgeGW->Monitoring] }
permissions:
  edge_publish: { principal: edge-device, action: publish, resource: MQTT, role: mqtt.publisher }
  function_write: { principal: function-sa, action: write, resource: TSDB, role: db.writer }
zones:
  field: { label: Field Devices, kind: partner, contains: [Sensor] }
  edge_site: { label: Edge Site, kind: onprem, contains: [EdgeGW] }
  cloud_ingest: { label: Cloud Ingest, kind: cloud, contains: [MQTT] }
  cloud_processing: { label: Cloud Processing, kind: cloud, contains: [Function] }
  cloud_data: { label: Cloud Data, kind: cloud, contains: [TSDB] }
  operations: { label: Operations, kind: operations, contains: [Alerting, Dashboard, OnCall, Monitoring] }
boundaries:
  field_boundary: { label: Field Boundary, kind: network_boundary, contains: [zone: field, zone: edge_site] }
view:
  default:
    base: overview
    overlays: [zone, dataflow, boundary]
`)
  },
  {
    id: "zero-trust-auth",
    title: "Zero-trust auth path",
    category: "Security design",
    description: "Identity provider, gateway validation, policy decision, IAM, secret access, and audit trail.",
    recommendation: {
      baseView: "overview",
      renderMode: "2d",
      overlays: ["zone", "auth", "permission", "boundary", "validation"]
    },
    source: bt(`
graph LR
  User[User] -->|sign in| IdP[External IdP]
  IdP -->|issues token| Browser[Browser App]
  Browser -->|HTTPS + JWT| Gateway[API Gateway]
  Gateway -->|validate JWT| IdP
  Gateway -->|policy input| PDP{Policy Decision}
  PDP -->|allow| Service[Service]
  Service -->|read secret| Secrets[Secret Manager]
  Service -->|audit| AuditLog[Audit Log]
---
title: "Zero-trust auth path"
nodes:
  User: { zone: client, layer: client, kind: user }
  Browser: { zone: client, layer: client, kind: web_app }
  IdP: { zone: external_identity, layer: identity, kind: oauth_provider, provider: external }
  Gateway: { zone: edge, layer: edge, kind: api_gateway, provider: gcp }
  PDP: { zone: security, layer: operations, kind: decision }
  Service: { zone: runtime, layer: runtime, kind: serverless_service, provider: gcp, principal: service-sa }
  Secrets: { zone: runtime, layer: data, kind: secret, provider: gcp }
  AuditLog: { zone: operations, layer: operations, kind: logging, provider: gcp }
edges:
  User->IdP: { flow: auth_check, data: login_request, boundaryCrossing: true }
  IdP->Browser:
    flow: token_issue
    auth: { token: JWT, issuer: IdP, recipient: Browser }
    boundaryCrossing: true
  Browser->Gateway:
    flow: request
    data: api_request
    auth: { token: JWT, issuer: IdP, validatedBy: Gateway }
    boundaryCrossing: true
  Gateway->IdP:
    flow: token_validate
    auth: { token: JWT, issuer: IdP, validatedBy: Gateway }
    boundaryCrossing: true
  Gateway->PDP:
    flow: auth_check
    data: policy_context
    auth: { token: JWT, issuer: IdP, validatedBy: Gateway }
  PDP->Service: { flow: request, data: api_request }
  Service->Secrets: { flow: data_read, data: secret_material, principal: service-sa }
  Service->AuditLog: { flow: logging, data: audit_event }
identities:
  service-sa: { kind: service_account, provider: gcp, attachedTo: Service }
data:
  login_request: { classification: personal, storage: transient, flows: [User->IdP] }
  api_request: { classification: confidential, storage: transient, flows: [Browser->Gateway, PDP->Service] }
  policy_context: { classification: confidential, storage: transient, flows: [Gateway->PDP] }
  secret_material: { classification: restricted, storage: durable, storedIn: [Secrets], flows: [Service->Secrets] }
  audit_event: { classification: internal, storage: durable, storedIn: [AuditLog], flows: [Service->AuditLog] }
permissions:
  service_secret: { principal: service-sa, action: read, resource: Secrets, role: roles/secretmanager.secretAccessor }
zones:
  client: { label: Client, kind: client, contains: [User, Browser] }
  external_identity: { label: External Identity, kind: identity, contains: [IdP] }
  edge: { label: Edge, kind: cloud, contains: [Gateway] }
  security: { label: Security Policy, kind: operations, contains: [PDP] }
  runtime: { label: Runtime, kind: cloud, contains: [Service, Secrets] }
  operations: { label: Audit Operations, kind: operations, contains: [AuditLog] }
boundaries:
  external_auth: { label: External Auth Boundary, kind: trust_boundary, contains: [zone: external_identity] }
  runtime_policy: { label: Runtime Policy Boundary, kind: policy_boundary, contains: [zone: runtime] }
view:
  default:
    base: overview
    overlays: [zone, auth, permission, boundary, validation]
`)
  },
  {
    id: "incident-response",
    title: "Incident response workflow",
    category: "Operations planning",
    description: "Monitoring, alert routing, runbook automation, ticketing, rollback, and postmortem evidence.",
    recommendation: {
      baseView: "layer",
      renderMode: "2d",
      overlays: ["zone", "dataflow", "boundary", "validation"]
    },
    source: bt(`
graph LR
  Service[Production Service] -->|metrics| Metrics[Metrics]
  Service -->|logs| Logs[Logs]
  Metrics -->|alert| Alerting[Alerting]
  Logs -->|signal| Alerting
  Alerting -->|page| OnCall[On-call Engineer]
  Alerting -->|open ticket| Ticket[Incident Ticket]
  OnCall -->|start runbook| Runbook[Runbook Automation]
  Runbook -->|rollback| Deploy[Deploy System]
  Runbook -->|collect evidence| Evidence[(Evidence Store)]
  Ticket -->|postmortem| Postmortem[Postmortem]
---
title: "Incident response workflow"
nodes:
  Service: { zone: production, layer: runtime, kind: serverless_service, provider: gcp, principal: runtime-sa }
  Metrics: { zone: observability, layer: operations, kind: monitoring, provider: gcp }
  Logs: { zone: observability, layer: operations, kind: logging, provider: gcp }
  Alerting: { zone: operations, layer: operations, kind: alerting, provider: gcp }
  OnCall: { zone: operations, layer: operations, kind: user }
  Ticket: { zone: operations, layer: operations, kind: workflow }
  Runbook: { zone: automation, layer: operations, kind: workflow, principal: runbook-sa }
  Deploy: { zone: delivery, layer: operations, kind: ci_cd, principal: deploy-sa }
  Evidence: { zone: audit, layer: data, kind: object_storage, provider: gcp }
  Postmortem: { zone: operations, layer: operations, kind: web_app }
edges:
  Service->Metrics: { flow: metrics_export, data: metric_signal }
  Service->Logs: { flow: log_export, data: log_signal }
  Metrics->Alerting: { flow: message_send, data: alert_signal }
  Logs->Alerting: { flow: message_send, data: alert_signal }
  Alerting->OnCall: { flow: message_send, data: page_message, boundaryCrossing: true }
  Alerting->Ticket: { flow: event_publish, data: incident_ticket }
  OnCall->Runbook: { flow: admin_operation, data: runbook_request, boundaryCrossing: true }
  Runbook->Deploy: { flow: deployment, data: rollback_plan, principal: runbook-sa }
  Runbook->Evidence: { flow: data_write, data: incident_evidence, principal: runbook-sa }
  Ticket->Postmortem: { flow: data_write, data: incident_ticket }
identities:
  runtime-sa: { kind: service_account, provider: gcp, attachedTo: Service }
  runbook-sa: { kind: service_account, provider: gcp, attachedTo: Runbook }
  deploy-sa: { kind: service_account, provider: gcp, attachedTo: Deploy }
data:
  metric_signal: { classification: internal, storage: transient, flows: [Service->Metrics] }
  log_signal: { classification: internal, storage: durable, storedIn: [Logs], flows: [Service->Logs] }
  alert_signal: { classification: internal, storage: transient, flows: [Metrics->Alerting, Logs->Alerting] }
  page_message: { classification: internal, storage: transient, flows: [Alerting->OnCall] }
  incident_ticket: { classification: internal, storage: durable, storedIn: [Ticket], flows: [Alerting->Ticket, Ticket->Postmortem] }
  runbook_request: { classification: confidential, storage: transient, flows: [OnCall->Runbook] }
  rollback_plan: { classification: confidential, storage: transient, flows: [Runbook->Deploy] }
  incident_evidence: { classification: confidential, storage: durable, storedIn: [Evidence], flows: [Runbook->Evidence] }
permissions:
  runbook_deploy: { principal: runbook-sa, action: rollback, resource: Deploy, role: roles/clouddeploy.operator }
  runbook_evidence: { principal: runbook-sa, action: write, resource: Evidence, role: roles/storage.objectCreator }
zones:
  production: { label: Production, kind: project, contains: [Service] }
  observability: { label: Observability, kind: operations, contains: [Metrics, Logs] }
  operations: { label: Incident Ops, kind: operations, contains: [Alerting, OnCall, Ticket, Postmortem] }
  automation: { label: Automation, kind: operations, contains: [Runbook] }
  delivery: { label: Delivery, kind: project, contains: [Deploy] }
  audit: { label: Audit Evidence, kind: project, contains: [Evidence] }
boundaries:
  human_boundary: { label: Human Response Boundary, kind: policy_boundary, contains: [zone: operations] }
view:
  default:
    base: layer
    overlays: [zone, dataflow, boundary, validation]
`)
  },
  {
    id: "screenflow-onboarding",
    title: "Onboarding prototype",
    category: "UX prototype",
    description: "Prototype view sample with scenarios, hotspots, auth, boundary, and dataflow metadata.",
    recommendation: {
      baseView: "prototype",
      renderMode: "2d",
      overlays: ["auth", "dataflow", "boundary", "validation"]
    },
    source: bt(`
graph LR
  Welcome[Welcome] -->|start| Signup[Sign Up]
  Signup -->|submit| Verify[Email Verify]
  Verify -->|success| Profile[Profile Setup]
  Profile -->|continue| Consent[Consent WebView]
  Consent -->|redirect| Dashboard[Dashboard]
  Signup -->|error| ErrorScreen[Error]
---
mode: screenflow
title: "Onboarding prototype"
nodes:
  Welcome: { zone: app, layer: client, kind: page, frame: { device: mobile, width: 390, height: 844 } }
  Signup: { zone: app, layer: client, kind: form, frame: { device: mobile, width: 390, height: 844 } }
  Verify: { zone: app, layer: client, kind: page, frame: { device: mobile, width: 390, height: 844 } }
  Profile: { zone: app, layer: client, kind: form, frame: { device: mobile, width: 390, height: 844 } }
  Consent: { zone: external_consent, layer: external, kind: webview, frame: { device: mobile, width: 390, height: 844 } }
  Dashboard: { zone: app, layer: client, kind: completion_screen, frame: { device: mobile, width: 390, height: 844 } }
  ErrorScreen: { zone: app, layer: client, kind: error_screen, frame: { device: mobile, width: 390, height: 844 } }
edges:
  Welcome->Signup:
    flow: navigate
    trigger: click
    hotspot: { x: 40, y: 680, width: 310, height: 56 }
  Signup->Verify:
    flow: submit
    trigger: submit
    data: signup_form
    hotspot: { x: 40, y: 680, width: 310, height: 56 }
  Verify->Profile:
    flow: success
    trigger: redirect
    auth: { token: session, issuer: Verify, validatedBy: Dashboard }
  Profile->Consent:
    flow: redirect
    trigger: click
    data: consent_request
    boundaryCrossing: true
    hotspot: { x: 40, y: 600, width: 310, height: 56 }
  Consent->Dashboard:
    flow: redirect
    trigger: redirect
    data: consent_result
    boundaryCrossing: true
  Signup->ErrorScreen:
    flow: error
    trigger: submit
    data: signup_form
data:
  signup_form: { classification: personal, storage: transient, flows: [Signup->Verify, Signup->ErrorScreen] }
  consent_request: { classification: personal, storage: transient, flows: [Profile->Consent] }
  consent_result: { classification: confidential, storage: transient, flows: [Consent->Dashboard] }
zones:
  app: { label: Mobile App, kind: client, contains: [Welcome, Signup, Verify, Profile, Dashboard, ErrorScreen] }
  external_consent: { label: Consent Provider, kind: partner, contains: [Consent] }
boundaries:
  consent_boundary: { label: External Consent Boundary, kind: trust_boundary, contains: [zone: external_consent] }
scenarios:
  happy_path:
    label: Onboarding happy path
    start: Welcome
    steps:
      - Welcome->Signup
      - Signup->Verify
      - Verify->Profile
      - Profile->Consent
      - Consent->Dashboard
  validation_error:
    label: Signup validation error
    start: Welcome
    steps:
      - Welcome->Signup
      - Signup->ErrorScreen
view:
  default:
    base: prototype
    overlays: [auth, dataflow, boundary, validation]
`)
  },
  {
    id: "enterprise-network",
    title: "Enterprise network landing zone",
    category: "Network design",
    description: "Shared VPC, service projects, private service access, on-prem VPN, and peering.",
    recommendation: {
      baseView: "overview",
      renderMode: "2d",
      overlays: ["zone", "boundary", "dataflow", "permission"]
    },
    source: bt(`
graph LR
  OnPrem[On-prem Network] -->|IPsec VPN| VPN[Cloud VPN]
  VPN -->|route| SharedVPC[Shared VPC]
  SharedVPC -->|host subnet| HostSubnet[Host Subnet]
  SharedVPC -->|prd subnet| PrdSubnet[Prod Subnet]
  SharedVPC -->|stg subnet| StgSubnet[Staging Subnet]
  PrdSubnet -->|private access| CloudSQL[(Cloud SQL)]
  StgSubnet -->|private access| Cache[(Memorystore)]
  Producer[Service Producer VPC] -->|VPC peering| SharedVPC
  NetOps[Network Ops] -->|change route| Router[Cloud Router]
  Router -->|advertise| VPN
---
title: "Enterprise network landing zone"
nodes:
  OnPrem: { zone: onprem, layer: external, kind: network_boundary }
  VPN: { zone: host_project, layer: network, kind: vpn, provider: gcp }
  SharedVPC: { zone: host_project, layer: network, kind: vpc, provider: gcp }
  HostSubnet: { zone: host_project, layer: network, kind: subnet, provider: gcp }
  PrdSubnet: { zone: service_projects, layer: network, kind: subnet, provider: gcp }
  StgSubnet: { zone: service_projects, layer: network, kind: subnet, provider: gcp }
  CloudSQL: { zone: service_projects, layer: data, kind: relational_database, provider: gcp }
  Cache: { zone: service_projects, layer: data, kind: cache, provider: gcp }
  Producer: { zone: producer, layer: external, kind: vpc, provider: gcp }
  NetOps: { zone: operations, layer: operations, kind: user, principal: network-admin }
  Router: { zone: host_project, layer: network, kind: router, provider: gcp }
edges:
  OnPrem->VPN: { flow: network_route, data: private_traffic, boundaryCrossing: true }
  VPN->SharedVPC: { flow: network_route, data: private_traffic }
  SharedVPC->HostSubnet: { flow: network_route, data: subnet_route }
  SharedVPC->PrdSubnet: { flow: network_route, data: subnet_route }
  SharedVPC->StgSubnet: { flow: network_route, data: subnet_route }
  PrdSubnet->CloudSQL: { flow: data_access, data: app_private_data }
  StgSubnet->Cache: { flow: data_access, data: cache_entry }
  Producer->SharedVPC: { flow: network_route, data: service_endpoint, boundaryCrossing: true }
  NetOps->Router: { flow: admin_operation, data: route_change, principal: network-admin }
  Router->VPN: { flow: network_route, data: route_advertisement }
identities:
  network-admin: { kind: user, provider: internal, attachedTo: NetOps }
data:
  private_traffic: { classification: confidential, storage: transient, flows: [OnPrem->VPN, VPN->SharedVPC] }
  subnet_route: { classification: internal, storage: transient, flows: [SharedVPC->HostSubnet, SharedVPC->PrdSubnet, SharedVPC->StgSubnet] }
  app_private_data: { classification: confidential, storage: durable, storedIn: [CloudSQL], flows: [PrdSubnet->CloudSQL] }
  cache_entry: { classification: internal, storage: transient, storedIn: [Cache], flows: [StgSubnet->Cache] }
  service_endpoint: { classification: internal, storage: transient, flows: [Producer->SharedVPC] }
  route_change: { classification: confidential, storage: durable, flows: [NetOps->Router] }
  route_advertisement: { classification: internal, storage: transient, flows: [Router->VPN] }
permissions:
  route_admin: { principal: network-admin, action: update, resource: Router, role: roles/compute.networkAdmin }
zones:
  onprem: { label: On-premises, kind: onprem, contains: [OnPrem] }
  host_project: { label: Shared VPC Host Project, kind: project, contains: [VPN, SharedVPC, HostSubnet, Router] }
  service_projects: { label: Service Projects, kind: project, contains: [PrdSubnet, StgSubnet, CloudSQL, Cache] }
  producer: { label: Service Producer, kind: partner, contains: [Producer] }
  operations: { label: Network Operations, kind: operations, contains: [NetOps] }
boundaries:
  private_network: { label: Private Network Boundary, kind: network_boundary, contains: [zone: host_project, zone: service_projects] }
  onprem_boundary: { label: On-prem Boundary, kind: trust_boundary, contains: [zone: onprem] }
view:
  default:
    base: overview
    overlays: [zone, boundary, dataflow, permission]
`)
  },
  {
    id: "ai-rag-service",
    title: "RAG service blueprint",
    category: "AI application",
    description: "Document ingestion, vector retrieval, API serving, model provider boundary, and observability.",
    recommendation: {
      baseView: "overview",
      renderMode: "3d",
      overlays: ["zone", "dataflow", "boundary", "permission"]
    },
    source: bt(`
graph LR
  Admin[Content Admin] -->|upload| Upload[Upload Portal]
  Upload -->|store docs| Bucket[(Document Bucket)]
  Bucket -->|trigger| Ingest[Ingest Worker]
  Ingest -->|embed chunks| ModelAPI[Model API]
  Ingest -->|write vectors| VectorDB[(Vector DB)]
  User[End User] -->|ask| Web[Web App]
  Web -->|HTTPS + JWT| APIGW[API Gateway]
  APIGW -->|retrieve| RAG[RAG Service]
  RAG -->|vector search| VectorDB
  RAG -->|generate| ModelAPI
  RAG -->|logs| Observability[Observability]
---
title: "RAG service blueprint"
nodes:
  Admin: { zone: admin, layer: client, kind: user }
  Upload: { zone: admin, layer: client, kind: web_app }
  Bucket: { zone: data, layer: data, kind: object_storage, provider: gcp }
  Ingest: { zone: processing, layer: runtime, kind: batch_job, provider: gcp, principal: ingest-sa }
  ModelAPI: { zone: external_ai, layer: external, kind: external_page, provider: openai }
  VectorDB: { zone: data, layer: data, kind: nosql_database, provider: gcp }
  User: { zone: client, layer: client, kind: user }
  Web: { zone: client, layer: client, kind: web_app }
  APIGW: { zone: serving, layer: edge, kind: api_gateway, provider: gcp }
  RAG: { zone: serving, layer: runtime, kind: serverless_service, provider: gcp, principal: rag-sa }
  Observability: { zone: operations, layer: operations, kind: monitoring, provider: gcp }
edges:
  Admin->Upload: { flow: request, data: doc_upload }
  Upload->Bucket: { flow: data_write, data: source_document }
  Bucket->Ingest: { flow: event_publish, data: source_document }
  Ingest->ModelAPI: { flow: api_call, data: document_chunk, boundaryCrossing: true }
  Ingest->VectorDB: { flow: data_write, data: vector_embedding, principal: ingest-sa }
  User->Web:
    flow: request
    data: question
    auth: { token: JWT, issuer: APIGW, validatedBy: APIGW }
  Web->APIGW:
    flow: request
    data: question
    auth: { token: JWT, issuer: APIGW, validatedBy: APIGW }
  APIGW->RAG: { flow: request, data: question }
  RAG->VectorDB: { flow: data_read, data: vector_embedding, principal: rag-sa }
  RAG->ModelAPI: { flow: api_call, data: prompt_context, boundaryCrossing: true }
  RAG->Observability: { flow: telemetry_export, data: inference_metric }
identities:
  ingest-sa: { kind: service_account, provider: gcp, attachedTo: Ingest }
  rag-sa: { kind: service_account, provider: gcp, attachedTo: RAG }
data:
  doc_upload: { classification: confidential, storage: transient, flows: [Admin->Upload] }
  source_document: { classification: confidential, storage: durable, storedIn: [Bucket], flows: [Upload->Bucket, Bucket->Ingest] }
  document_chunk: { classification: confidential, storage: transient, flows: [Ingest->ModelAPI] }
  vector_embedding: { classification: confidential, storage: durable, storedIn: [VectorDB], flows: [Ingest->VectorDB, RAG->VectorDB] }
  question: { classification: personal, storage: transient, flows: [User->Web, Web->APIGW, APIGW->RAG] }
  prompt_context: { classification: confidential, storage: transient, flows: [RAG->ModelAPI] }
  inference_metric: { classification: internal, storage: transient, flows: [RAG->Observability] }
permissions:
  ingest_vectors: { principal: ingest-sa, action: write, resource: VectorDB, role: vector.writer }
  rag_vectors: { principal: rag-sa, action: read, resource: VectorDB, role: vector.reader }
zones:
  admin: { label: Content Admin, kind: client, contains: [Admin, Upload] }
  client: { label: End User, kind: client, contains: [User, Web] }
  data: { label: Knowledge Data, kind: project, contains: [Bucket, VectorDB] }
  processing: { label: Ingestion Processing, kind: project, contains: [Ingest] }
  serving: { label: Serving Runtime, kind: project, contains: [APIGW, RAG] }
  external_ai: { label: External AI Provider, kind: partner, contains: [ModelAPI] }
  operations: { label: Operations, kind: operations, contains: [Observability] }
boundaries:
  ai_provider_boundary: { label: AI Provider Boundary, kind: trust_boundary, contains: [zone: external_ai] }
  knowledge_boundary: { label: Knowledge Data Boundary, kind: policy_boundary, contains: [zone: data] }
view:
  default:
    base: overview
    overlays: [zone, dataflow, boundary, permission]
`)
  },
  {
    id: "cloud-migration-timeline",
    title: "Cloud migration timeline (4D)",
    category: "Evolution / 4D",
    description: "On-prem to cloud migration across four phases; scrub the phase slider to watch components appear, deprecate, and retire.",
    recommendation: {
      baseView: "overview",
      renderMode: "2d",
      overlays: ["zone", "timeline"]
    },
    source: bt(`
graph LR
  Web[Web Frontend] --> AppOld[Legacy App]
  Web --> AppNew[Cloud App]
  AppOld --> DbOld[(Legacy DB)]
  AppNew --> DbNew[(Cloud DB)]
  DbOld -->|replicate| DbNew
---
title: "Cloud migration timeline"
description: "Blue-green style on-prem to cloud migration modeled as timeline phases."
nodes:
  Web:
    zone: client
    layer: client
    kind: web_app
  AppOld:
    zone: onprem
    layer: runtime
    kind: runtime_service
    principal: legacy-app-sa
    lifecycle: { removed: done, states: { cutover: deprecated } }
  DbOld:
    zone: onprem
    layer: data
    kind: legacy_database
    lifecycle: { removed: done, states: { cutover: deprecated } }
  AppNew:
    zone: cloud
    layer: runtime
    kind: runtime_service
    provider: gcp
    principal: cloud-app-sa
    lifecycle: { added: parallel, states: { parallel: planned, cutover: active } }
  DbNew:
    zone: cloud
    layer: data
    kind: relational_database
    provider: gcp
    lifecycle: { added: parallel, states: { parallel: planned, cutover: active } }
edges:
  Web->AppOld:
    flow: request
    boundaryCrossing: true
  Web->AppNew:
    flow: request
    boundaryCrossing: true
  AppOld->DbOld:
    flow: data_access
    principal: legacy-app-sa
  AppNew->DbNew:
    flow: data_access
    principal: cloud-app-sa
  DbOld->DbNew:
    flow: replication
    boundaryCrossing: true
    lifecycle: { added: parallel, removed: done }
identities:
  legacy-app-sa: { kind: service_account, attachedTo: AppOld }
  cloud-app-sa: { kind: service_account, provider: gcp, attachedTo: AppNew }
zones:
  client:
    label: Client
    kind: client
    contains: [Web]
  onprem:
    label: On-premises
    kind: onprem
    contains: [AppOld, DbOld]
    lifecycle: { removed: done }
  cloud:
    label: Cloud
    kind: cloud
    contains: [AppNew, DbNew]
    lifecycle: { added: parallel }
timeline:
  label: Migration
  phases:
    now: { label: "Today" }
    parallel: { label: "Parallel run", at: "2026-Q3" }
    cutover: { label: "Cutover", at: "2026-Q4" }
    done: { label: "Cloud only", at: "2027-Q1" }
  default: now
view:
  default:
    base: overview
    overlays: [zone, timeline]
`)
  },
  {
    id: "strangler-microservices-4d",
    title: "Strangler-fig microservices (4D)",
    category: "Evolution / 4D",
    description: "Six-phase monolith-to-microservices migration: facade first, per-domain extraction with planned states, a transient dual-write sync worker, deprecation, cutover, and retirement.",
    recommendation: {
      baseView: "overview",
      renderMode: "2d",
      overlays: ["zone", "timeline"]
    },
    source: bt(`
graph LR
  Web[Web App] --> LB[Load Balancer]
  LB --> Monolith[Monolith]
  LB --> Facade[API Gateway]
  Facade --> Monolith
  Facade --> OrdersSvc[Orders Service]
  Facade --> PaySvc[Payments Service]
  Monolith --> MonoDB[(Monolith DB)]
  OrdersSvc --> OrdersDB[(Orders DB)]
  PaySvc --> PayDB[(Payments DB)]
  OrdersSvc --> EventBus[Order Events]
  PaySvc --> EventBus
  SyncWorker[Dual-write Sync] --> MonoDB
  SyncWorker --> OrdersDB
  SyncWorker --> PayDB
  Monolith --> Monitor[Ops Monitor]
  OrdersSvc --> Monitor
  PaySvc --> Monitor
---
title: "Strangler-fig microservices migration"
description: "Monolith to microservices over six phases: facade first, per-domain extraction with planned states, a transient dual-write sync worker, deprecation, cutover, and retirement."
nodes:
  Web:
    zone: client
    layer: client
    kind: web_app
  LB:
    zone: edge
    layer: edge
    kind: load_balancer
  Facade:
    zone: edge
    layer: edge
    kind: api_gateway
    lifecycle: { added: facade, states: { facade: planned, orders: active } }
  Monolith:
    zone: legacy
    layer: runtime
    kind: runtime_service
    principal: monolith-sa
    lifecycle: { removed: retire, states: { payments: deprecated, cutover: removing } }
  MonoDB:
    zone: legacy
    layer: data
    kind: legacy_database
    lifecycle: { removed: retire, states: { cutover: deprecated } }
  OrdersSvc:
    zone: platform
    layer: runtime
    kind: container_service
    provider: gcp
    principal: orders-sa
    lifecycle: { added: orders, states: { orders: planned, payments: active } }
  OrdersDB:
    zone: platform
    layer: data
    kind: relational_database
    provider: gcp
    lifecycle: { added: orders, states: { orders: planned, payments: active } }
  PaySvc:
    zone: platform
    layer: runtime
    kind: container_service
    provider: gcp
    principal: pay-sa
    lifecycle: { added: payments, states: { payments: planned, cutover: active } }
  PayDB:
    zone: platform
    layer: data
    kind: relational_database
    provider: gcp
    lifecycle: { added: payments, states: { payments: planned, cutover: active } }
  EventBus:
    zone: platform
    layer: messaging
    kind: queue
    provider: gcp
    lifecycle: { added: payments }
  SyncWorker:
    zone: platform
    layer: runtime
    kind: batch_job
    provider: gcp
    principal: sync-sa
    description: "Transient dual-write worker; exists only while legacy and platform overlap."
    lifecycle: { added: orders, removed: retire, states: { cutover: removing } }
  Monitor:
    zone: ops
    layer: operations
    kind: monitoring
    provider: datadog
edges:
  Web->LB:
    flow: request
    boundaryCrossing: true
  LB->Monolith:
    flow: request
    boundaryCrossing: true
    description: "Direct legacy routing ends at cutover, before the monolith itself retires."
    lifecycle: { removed: cutover }
  LB->Facade:
    flow: request
  Facade->Monolith:
    flow: request
    boundaryCrossing: true
    description: "Strangler passthrough for not-yet-extracted domains."
    lifecycle: { removed: retire }
  Facade->OrdersSvc:
    flow: request
    boundaryCrossing: true
  Facade->PaySvc:
    flow: request
    boundaryCrossing: true
  Monolith->MonoDB:
    flow: data_access
    principal: monolith-sa
  OrdersSvc->OrdersDB:
    flow: data_access
    principal: orders-sa
  PaySvc->PayDB:
    flow: data_access
    principal: pay-sa
  OrdersSvc->EventBus:
    flow: event_publish
  PaySvc->EventBus:
    flow: event_subscribe
  SyncWorker->MonoDB:
    flow: data_read
    principal: sync-sa
    boundaryCrossing: true
    lifecycle: { removed: cutover }
  SyncWorker->OrdersDB:
    flow: sync
    lifecycle: { removed: cutover }
  SyncWorker->PayDB:
    flow: sync
    lifecycle: { removed: cutover }
  Monolith->Monitor:
    flow: telemetry_export
    boundaryCrossing: true
    data: ops_event
  OrdersSvc->Monitor:
    flow: telemetry_export
    boundaryCrossing: true
    data: ops_event
  PaySvc->Monitor:
    flow: telemetry_export
    boundaryCrossing: true
    data: ops_event
identities:
  monolith-sa: { kind: service_account, attachedTo: Monolith }
  orders-sa: { kind: service_account, provider: gcp, attachedTo: OrdersSvc }
  pay-sa: { kind: service_account, provider: gcp, attachedTo: PaySvc }
  sync-sa: { kind: service_account, provider: gcp, attachedTo: SyncWorker }
data:
  ops_event:
    label: Operational Event
    classification: internal
    storage: transient
    flows: [Monolith->Monitor, OrdersSvc->Monitor, PaySvc->Monitor]
zones:
  client:
    label: Client
    kind: client
    contains: [Web]
  edge:
    label: Edge
    kind: network
    contains: [LB, Facade]
  legacy:
    label: Legacy (on-prem)
    kind: onprem
    contains: [Monolith, MonoDB]
    lifecycle: { removed: retire }
  platform:
    label: Cloud Platform
    kind: cloud
    contains: [OrdersSvc, OrdersDB, PaySvc, PayDB, EventBus, SyncWorker]
    lifecycle: { added: orders }
  ops:
    label: Operations
    kind: operations
    contains: [Monitor]
timeline:
  label: Strangler migration
  phases:
    baseline: { label: "Monolith baseline" }
    facade: { label: "Facade in front", at: "2026-Q1" }
    orders: { label: "Extract Orders", at: "2026-Q2" }
    payments: { label: "Extract Payments", at: "2026-Q3" }
    cutover: { label: "Traffic cutover", at: "2026-Q4" }
    retire: { label: "Monolith retired", at: "2027-Q1" }
  default: baseline
view:
  default:
    base: overview
    overlays: [zone, timeline]
`)
  }
];
function ld(e) {
  return Nl.find((t) => t.id === e);
}
const dd = Zo;
export {
  Zo as ARCHMAP_VERSION,
  ml as BASE_VIEWS,
  Nl as DEFAULT_ARCHMAP_SAMPLES,
  cd as DEFAULT_ARCHMAP_SAMPLE_ID,
  As as DEFAULT_DIAGRAM_TAG_ACTIONS,
  Ss as DEFAULT_DIAGRAM_TAG_OVERLAYS,
  Ms as DEFAULT_DIAGRAM_TAG_RENDER_MODES,
  ks as DEFAULT_DIAGRAM_TAG_VIEWS,
  bl as RENDER_MODES,
  ai as STANDARD_BOUNDARY_KINDS,
  li as STANDARD_DATA_CLASSIFICATIONS,
  ii as STANDARD_FLOWS,
  ci as STANDARD_IDENTITY_KINDS,
  oi as STANDARD_KINDS,
  ri as STANDARD_LAYERS,
  di as STANDARD_LIFECYCLE_STATES,
  si as STANDARD_ZONE_KINDS,
  _s as attachPanZoom,
  Oi as buildTimeDecoration,
  nd as clearIcons,
  us as computeFitTransform,
  Ai as computeLayout,
  or as computePhasePresence,
  sd as createArchMapStream,
  Ls as createDiagramTags,
  vl as defineArchMapViewerElement,
  il as diagnosticsHtml,
  ga as extractArchMapBlocks,
  xl as fetchArchMapSource,
  ld as getArchMapSample,
  ed as getIcon,
  pi as getLastLayoutTimings,
  rd as getView,
  id as initialize,
  Is as injectDiagramTagsStyle,
  ls as inspectModelElement,
  ps as inspectorHtml,
  fs as isInteractiveTarget,
  td as listIcons,
  nr as listTimelinePhases,
  Ro as listViews,
  od as maxAbstractionDepth,
  zs as maxSubgraphDepth,
  Ts as maxZoneDepth,
  mn as parse,
  gl as parseOverlaysAttribute,
  Ws as projectAbstraction,
  Fs as projectSubgraphAbstraction,
  Hs as projectZoneAbstraction,
  Jl as registerIcon,
  Et as registerView,
  Jn as render,
  Wo as renderDiagnostics,
  bn as renderInspector,
  yo as reportDiagnosticsToConsole,
  xo as resolveIcon,
  Pt as resolveNodeIcons,
  mo as resolvePhaseId,
  Ql as toCanonicalModel,
  ad as validateRenderedSvgPorts,
  dd as version,
  Dn as viewerOptionsFromAttributes
};
