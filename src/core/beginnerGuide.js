import {
  eventWorkflowScenario,
  externalLbCloudRunScenario,
  fullShowcaseScenario,
  p0VmReachabilityScenario,
  peeringScenario,
  vpcScScenario
} from "./scenarios.js";

export const BEGINNER_PATHS = [
  {
    id: "web-api",
    title: "公開Web APIを作る",
    subtitle: "HTTPSで外からアクセスし、Cloud Runで処理する",
    load: externalLbCloudRunScenario,
    outcome: "External HTTPS Load Balancer、Cloud Run、Service Account、IAMの基本形を作ります。",
    next: ["Load Balancerが入口", "Cloud Runがアプリ本体", "Service Accountが実行権限"]
  },
  {
    id: "vm-network",
    title: "2台のVMを通信させる",
    subtitle: "VPC、Subnet、Firewall、VMの関係を理解する",
    load: p0VmReachabilityScenario,
    outcome: "ネットワークの最小構成を作り、Firewallが通信を許可しているか確認します。",
    next: ["VPCがネットワークの箱", "SubnetがIP範囲", "Firewallが通信ルール"]
  },
  {
    id: "event-flow",
    title: "イベント処理を作る",
    subtitle: "Cloud Run、Pub/Sub、Workflowsをつなぐ",
    load: eventWorkflowScenario,
    outcome: "非同期イベント、購読、制御フローを同じ図で見ます。",
    next: ["Topicがイベントの投入口", "Subscriptionが受け取り口", "Workflowsが処理順序"]
  },
  {
    id: "data-guard",
    title: "データ境界を守る",
    subtitle: "BigQuery/SpannerをVPC-SC境界で保護する",
    load: vpcScScenario,
    outcome: "境界外からデータへアクセスする危険をdry-runとして確認します。",
    next: ["Boundaryが守る範囲", "dry-runで影響確認", "Ingress/Egressを明示"]
  },
  {
    id: "peering",
    title: "VPC Peeringを理解する",
    subtitle: "つながる相手と、つながらない経路を確認する",
    load: peeringScenario,
    outcome: "Peeringは推移しないことを図と診断で確認します。",
    next: ["A-BとA-Cは別接続", "B-Cは自動では届かない", "直接PeeringやHub設計を検討"]
  },
  {
    id: "showcase",
    title: "全部入り構成を見る",
    subtitle: "生成、診断、レビュー、SLOまでまとめて確認する",
    load: fullShowcaseScenario,
    outcome: "P3までのCloudBricks機能を一気に見られる構成です。",
    next: ["構成図を見る", "診断を確認", "Code/Deployで生成物を見る"]
  }
];

export const BEGINNER_GLOSSARY = {
  "gcp.project": {
    plain: "Google Cloudの管理スコープ",
    why: "動く部品ではありません。API、権限、課金、リソースをまとめる箱です。"
  },
  "gcp.vpc": {
    plain: "クラウド内の専用ネットワーク",
    why: "VMやサービス同士がどのネットワークで通信するか決めます。"
  },
  "gcp.subnet": {
    plain: "ネットワーク内のIPアドレス範囲",
    why: "どのリージョンで、どのIP範囲を使うかを決めます。"
  },
  "gcp.vm": {
    plain: "仮想サーバー",
    why: "アプリや処理を動かすコンピュータです。"
  },
  "gcp.firewall": {
    plain: "通信を通す/止めるルール",
    why: "どこからどのポートへアクセスしてよいかを制御します。"
  },
  "gcp.serviceAccount": {
    plain: "サービスが名乗るID",
    why: "鍵そのものではありません。アプリがGoogle Cloud APIを使う時の権限の主体です。"
  },
  "gcp.loadBalancer": {
    plain: "外部からの入口",
    why: "インターネットから来たリクエストを安全にアプリへ振り分けます。"
  },
  "gcp.cloudRun": {
    plain: "コンテナを動かすサーバーレス実行場所",
    why: "サーバー管理なしでWeb APIやジョブを動かせます。"
  },
  "gcp.pubsubTopic": {
    plain: "イベントの投入口",
    why: "サービス間でメッセージを非同期に渡すために使います。"
  },
  "gcp.pubsubSubscription": {
    plain: "イベントの受け取り口",
    why: "Topicに入ったメッセージを処理側へ届けます。"
  },
  "gcp.workflows": {
    plain: "処理手順の台本",
    why: "複数API呼び出しや分岐、再試行を順番に実行します。"
  },
  "gcp.vpcServiceControl": {
    plain: "データを守る境界線",
    why: "BigQueryやSpannerなどへのアクセスを境界で制御します。"
  },
  "gcp.vpcPeering": {
    plain: "VPC同士の直接接続",
    why: "2つのネットワークをつなぎます。ただし別の接続へは自動で中継しません。"
  },
  "gcp.spanner": {
    plain: "大規模リレーショナルDB",
    why: "強整合性が必要なグローバルデータに使います。"
  },
  "gcp.bigQuery": {
    plain: "分析用データ倉庫",
    why: "大量データをSQLで分析します。"
  },
  "gcp.monitoringPack": {
    plain: "監視セット",
    why: "ダッシュボード、アラート、SLOをまとめて追加します。"
  },
  "raw.extension": {
    plain: "まだ専用対応していない部品",
    why: "新機能や未対応サービスを消さずに保持します。"
  }
};

export function beginnerExplanation(resource) {
  return BEGINNER_GLOSSARY[resource.type] || {
    plain: resource.support === "schema-driven" ? "スキーマから作った汎用Google Cloud部品" : "Google Cloud構成部品",
    why: "専用UIがないサービスも、設定を保持して生成対象にできます。"
  };
}

export function nextBeginnerActions(architecture, diagnostics) {
  if (!architecture.resources.some((resource) => resource.type === "gcp.project")) {
    return ["まずProjectを置きます。Google Cloudの作業場所になります。"];
  }
  const critical = diagnostics.find((item) => item.severity === "critical" || item.severity === "error");
  if (critical) {
    return [`先に「${critical.title}」を直します。理由: ${critical.detail}`];
  }
  if (!architecture.resources.some((resource) => resource.type === "gcp.monitoringPack")) {
    return ["次にMonitoring Packを追加すると、運用で見るべき指標が出ます。"];
  }
  return ["Graphで構成図を確認し、Code/DeployでTerraformと承認プランを生成します。"];
}
