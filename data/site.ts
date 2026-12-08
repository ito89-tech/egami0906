// サイト全体の設定。名前やキャッチコピーはここを書き換えるだけで反映されます。
export const site = {
  nameJa: "江上 遥大",
  nameEn: "Haruto Egami",
  role: "Freelance Full-Stack Engineer",
  roleJa: "フリーランス フルスタックエンジニア",
  /** ヒーロー背景に輪郭線で描く英単語 */
  outlineWord: "fullstack",
  title: "江上 遥大 | フリーランス フルスタックエンジニア",
  description:
    "フロントエンド・バックエンドからAWS / Google Cloud / Azureのインフラ構築・運用まで、ワンストップで対応するフリーランスのフルスタックエンジニアのポートフォリオサイトです。",
  copyright: "Haruto Egami",
};

export const navItems = [
  { id: "service", label: "SERVICE", ja: "サービス" },
  { id: "works", label: "WORKS", ja: "実績" },
  { id: "skills", label: "SKILLS", ja: "スキル" },
  { id: "stack", label: "STACK", ja: "技術スタック" },
  { id: "cloud", label: "CLOUD", ja: "インフラ" },
  { id: "strength", label: "STRENGTH", ja: "選ばれる理由" },
  { id: "flow", label: "FLOW", ja: "ご依頼の流れ" },
] as const;
