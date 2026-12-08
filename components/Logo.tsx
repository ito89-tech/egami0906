import { site } from "@/data/site";

/** 名前から作るワードマーク（例: haruto.egami） */
export default function Logo({ className = "" }: { className?: string }) {
  const [first, ...rest] = site.nameEn.toLowerCase().split(" ");
  return (
    <span className={`logo ${className}`} aria-label={site.nameEn}>
      {first}
      <span className="dot">.</span>
      {rest.join("")}
    </span>
  );
}
