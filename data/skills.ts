// スキル・技術スタック・インフラの掲載データ

export const services = [
  {
    no: "01",
    lead: "LP・コーポレートサイトから\nECサイトまで",
    title: "Webサイト制作",
    icon: "web",
  },
  {
    no: "02",
    lead: "業務システムやSaaS、\nスマホ対応Webアプリを開発",
    title: "Webアプリ・\nシステム開発",
    icon: "app",
  },
  {
    no: "03",
    lead: "AWS / GCP / Azure ほか\nあらゆるクラウドに対応",
    title: "クラウドインフラ構築",
    icon: "cloud",
  },
  {
    no: "04",
    lead: "公開後の監視・保守から\n改善提案まで伴走",
    title: "保守・運用・改善",
    icon: "ops",
  },
] as const;

export const skillGroups = [
  {
    no: "01",
    label: "Frontend",
    ja: "フロントエンド",
    items: ["HTML / CSS / Sass", "JavaScript / TypeScript", "React / Next.js", "Vue.js / Nuxt", "Svelte / Astro", "Tailwind CSS", "GSAP / Three.js", "WordPress / Headless CMS"],
  },
  {
    no: "02",
    label: "Backend",
    ja: "バックエンド",
    items: ["Node.js / NestJS / Express", "PHP / Laravel", "Python / Django / FastAPI", "Ruby / Rails", "Go", "Java / Spring Boot", "REST / GraphQL / gRPC", "認証・決済・外部API連携"],
  },
  {
    no: "03",
    label: "Infrastructure",
    ja: "インフラ",
    items: ["AWS", "Google Cloud", "Microsoft Azure", "Vercel / Netlify / Cloudflare", "Firebase / Supabase", "さくら / Xserver / ConoHa", "Linux サーバー構築", "ネットワーク・セキュリティ設計"],
  },
  {
    no: "04",
    label: "Database",
    ja: "データベース",
    items: ["MySQL / MariaDB", "PostgreSQL", "SQL Server / Oracle", "Amazon Aurora / Cloud SQL", "DynamoDB / Firestore", "MongoDB", "Redis / Memcached", "BigQuery / データ基盤"],
  },
  {
    no: "05",
    label: "DevOps",
    ja: "DevOps・運用",
    items: ["Docker / Kubernetes", "Terraform / CloudFormation", "GitHub Actions / CircleCI", "監視・ログ基盤構築", "負荷対策・パフォーマンス改善", "SRE・障害対応", "テスト自動化", "セキュリティ診断対応"],
  },
] as const;

export const stackCards = [
  {
    image: "/images/stack-frontend.jpg",
    label: "FRONTEND",
    title: "見た目と使いやすさを両立する、モダンなフロントエンド開発",
    tags: ["React", "Next.js", "Vue.js"],
  },
  {
    image: "/images/stack-backend.jpg",
    label: "BACKEND",
    title: "業務ロジックやAPIを、堅牢で拡張しやすい設計で実装",
    tags: ["Node.js", "Laravel", "Python"],
  },
  {
    image: "/images/stack-infra.jpg",
    label: "INFRASTRUCTURE",
    title: "クラウドからオンプレミスまで、止まらない基盤をつくる",
    tags: ["AWS", "GCP", "Azure"],
  },
] as const;

export const stackRows = [
  { area: "設計", tag: "Design", text: "要件定義・情報設計・DB設計・API設計・UI/UXワイヤーフレーム" },
  { area: "フロント", tag: "Frontend", text: "SPA / SSR / SSG、アニメーション実装、アクセシビリティ・表示速度の最適化" },
  { area: "バックエンド", tag: "Backend", text: "管理画面・会員機能・予約／決済・在庫連携など、業務に合わせたシステム開発" },
  { area: "インフラ", tag: "Infra", text: "サーバーレス / コンテナ / VM 構成の設計・構築、IaC によるコード管理" },
  { area: "運用", tag: "Ops", text: "監視・アラート設計、バックアップ、脆弱性対応、コスト最適化の継続的な改善" },
] as const;

export const clouds = [
  {
    name: "AWS",
    full: "Amazon Web Services",
    services: ["EC2 / ECS / Fargate / Lambda", "S3 / CloudFront / Route 53", "RDS / Aurora / DynamoDB", "VPC / IAM / WAF", "CloudWatch / CDK / CloudFormation"],
  },
  {
    name: "Google Cloud",
    full: "Google Cloud Platform",
    services: ["Cloud Run / GKE / Compute Engine", "Cloud Functions / App Engine", "Cloud SQL / Firestore / BigQuery", "Cloud Storage / Cloud CDN", "Cloud Build / Pub/Sub"],
  },
  {
    name: "Azure",
    full: "Microsoft Azure",
    services: ["App Service / Functions", "AKS / Container Apps / VM", "Azure SQL / Cosmos DB", "Blob Storage / Front Door", "Entra ID / Azure DevOps"],
  },
] as const;

export const otherPlatforms = [
  "Vercel",
  "Netlify",
  "Cloudflare",
  "Firebase",
  "Supabase",
  "Render",
  "Heroku",
  "Oracle Cloud",
  "さくらのクラウド",
  "Xserver",
  "ConoHa",
  "レンタルサーバー各種",
  "オンプレミス",
  "ハイブリッドクラウド",
] as const;

export const strengths = [
  {
    no: "POINT 01",
    image: "/images/strength-01-requirements.jpg",
    title: "窓口ひとつで、最初から最後まで",
    text: "ヒアリング・設計・開発・インフラ・運用まで、すべて私が直接担当。伝言ゲームが起きないから、認識のズレも手戻りも最小限です。",
    foot: "One-stop",
  },
  {
    no: "POINT 02",
    image: "/images/strength-02.jpg",
    title: "少人数だから、速くて無駄がない",
    text: "フロントもサーバーもわかるエンジニアが一人で完結させるので、意思決定と実装がとにかく速い。コストも必要な分だけです。",
    foot: "Speed",
  },
  {
    no: "POINT 03",
    image: "/images/strength-03.jpg",
    title: "つくって終わりにしない運用力",
    text: "クラウドの監視・保守、アクセス解析にもとづく改善提案まで。公開後も長く安心して任せられるパートナーを目指しています。",
    foot: "Long-term",
  },
] as const;

export const flowSteps = [
  { no: "01", title: "ヒアリング", text: "課題・目的・ご予算をうかがいます" },
  { no: "02", title: "ご提案・お見積り", text: "最適な構成と進め方をご提案" },
  { no: "03", title: "設計・開発", text: "こまめに共有しながら実装" },
  { no: "04", title: "インフラ構築・公開", text: "本番環境を構築してリリース" },
  { no: "05", title: "運用・改善", text: "保守・監視・改善を継続サポート" },
] as const;
