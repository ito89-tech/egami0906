// 実績のカテゴリー定義（表示順）
export const categories = [
  { id: "cafe", ja: "カフェ・喫茶", en: "CAFE" },
  { id: "sweets", ja: "スイーツ・ベーカリー", en: "SWEETS & BAKERY" },
  { id: "restaurant", ja: "レストラン・飲食店", en: "RESTAURANT" },
  { id: "drink", ja: "お酒・飲料・お茶", en: "DRINK" },
  { id: "food", ja: "食品・農業", en: "FOOD & FARM" },
  { id: "product", ja: "プロダクト・ライフスタイル", en: "PRODUCT & LIFESTYLE" },
  { id: "architecture", ja: "建築・住宅・不動産", en: "ARCHITECTURE" },
  { id: "travel", ja: "旅行・宿泊・地域", en: "TRAVEL & LOCAL" },
  { id: "tech", ja: "IT・Webサービス", en: "TECH" },
  { id: "corporate", ja: "コーポレート・メーカー", en: "CORPORATE" },
  { id: "craft", ja: "伝統工芸・ものづくり", en: "CRAFT" },
  { id: "recruit", ja: "採用サイト", en: "RECRUIT" },
  { id: "education", ja: "教育・保育・医療", en: "EDUCATION" },
  { id: "culture", ja: "エンタメ・カルチャー", en: "CULTURE" },
  { id: "webapp", ja: "Webアプリ・ツール", en: "WEB APP & TOOL" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Work = {
  slug: string;
  url: string;
  title: string;
  category: CategoryId;
  /** スライダーで大きく見せる注目実績 */
  featured?: boolean;
  /** スマホ版スクリーンショット（public/works/mobile/<slug>.webp）がある */
  mobile?: boolean;
};
