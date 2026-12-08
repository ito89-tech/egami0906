import Image from "next/image";
import { stackCards, stackRows } from "@/data/skills";
import SectionTitle from "./SectionTitle";

export default function Stack() {
  return (
    <section className="sec" id="stack" data-label="STACK">
      <span className="sec-bar" data-reveal />
      <div className="wrap">
        <SectionTitle en="STACK" ja="技術スタック" />
        <p className="sec-desc fade-up" data-reveal>
          フロントエンドからバックエンド、インフラまでを網羅するフルスタックな技術力で、設計から運用まで一貫して担当します。
        </p>

        <div className="stack-cards">
          {stackCards.map((c, i) => (
            <article className="stack-card" data-reveal key={c.label} style={{ ["--d" as string]: `${i * 0.12}s` }}>
              <div className="stack-card-img">
                <Image src={c.image} alt="" width={1600} height={1000} sizes="(max-width: 1023px) 100vw, 33vw" />
              </div>
              <div className="stack-card-body">
                <p className="stack-card-label">{c.label}</p>
                <h3 className="stack-card-title">{c.title}</h3>
                <div className="stack-card-tags">
                  {c.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <ul className="stack-rows">
          {stackRows.map((r, i) => (
            <li className="stack-row clip" data-reveal key={r.area} style={{ ["--d" as string]: `${i * 0.06}s` }}>
              <span className="stack-row-area">{r.area}</span>
              <span className="tag">{r.tag}</span>
              <span>{r.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
