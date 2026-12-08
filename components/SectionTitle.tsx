/** 中央揃えの英字大見出し + 日本語サブ。紫のブロックが抜けて現れる */
export default function SectionTitle({ en, ja }: { en: string; ja?: string }) {
  return (
    <div className="sec-heading">
      <h2 className="sec-title">
        <span className="wipe wipe--soft" data-reveal>
          {en}
        </span>
      </h2>
      {ja && (
        <span className="sec-sub clip" data-reveal style={{ ["--d" as string]: "0.3s" }}>
          {ja}
        </span>
      )}
    </div>
  );
}
