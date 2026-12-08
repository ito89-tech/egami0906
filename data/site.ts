// サイト全体の設定。名前やキャッチコピーはここを書き換えるだけで反映されます。
export const site = {
  nameJa: "山田 太郎",
  nameEn: "Taro Yamada",
  role: "Freelance Full-Stack Engineer",
  roleJa: "フリーランス フルスタックエンジニア",
  /** ヒーロー背景に輪郭線で描く英単語 */
  outlineWord: "fullstack",
  title: "山田 太郎 | フリーランス フルスタックエンジニア",
  description:
    "フロントエンド・バックエンドからAWS / Google Cloud / Azureのインフラ構築・運用まで、ワンストップで対応するフリーランスのフルスタックエンジニアのポートフォリオサイトです。",
  copyright: "Taro Yamada",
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
