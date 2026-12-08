"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { categories, type CategoryId, type Work } from "@/data/categories";
import { ChevronDown } from "./Icons";

const PREVIEW_PER_CATEGORY = 6;
const PAGE = 12;

const domainOf = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/index\.(php|html?)$/, "").replace(/\/$/, "");

function WorkCard({ work, i }: { work: Work; i: number }) {
  const cat = categories.find((c) => c.id === work.category);
  return (
    <a
      className="work-card"
      href={work.url}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal
      style={{ ["--d" as string]: `${(i % 3) * 0.08}s` }}
    >
      <div className="work-thumb">
        <div className="work-thumb-bar" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <div className="work-thumb-img">
          <Image
            src={`/works/${work.slug}.webp`}
            alt={`${work.title} のファーストビュー`}
            width={1200}
            height={750}
            sizes="(max-width: 767px) 100vw, (max-width: 1180px) 45vw, 30vw"
          />
        </div>
      </div>
      <div className="work-meta">
        <span className="tag">{cat?.ja}</span>
        <span className="work-domain">{domainOf(work.url)}</span>
      </div>
      <h4 className="work-title">{work.title}</h4>
    </a>
  );
}

/** カテゴリー別に整理した実績一覧 */
export default function WorksGallery({ works }: { works: Work[] }) {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [shown, setShown] = useState(PAGE);

  const grouped = useMemo(
    () =>
      categories
        .map((c) => ({ ...c, items: works.filter((w) => w.category === c.id) }))
        .filter((c) => c.items.length > 0),
    [works]
  );

  const select = (id: CategoryId | "all") => {
    setActive(id);
    setShown(PAGE);
    document.getElementById("works-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const current = grouped.find((g) => g.id === active);

  return (
    <div className="works-list" id="works-list">
      <div className="works-list-head">
        <h3 className="works-list-title">
          実績一覧<small>CATEGORY</small>
        </h3>
        <p className="works-count">
          <b>{active === "all" ? works.length : current?.items.length}</b>
          {active === "all" ? "PROJECTS" : `PROJECTS / ${current?.en}`}
        </p>
      </div>

      <div className="cat-tabs" role="tablist" aria-label="実績のカテゴリー">
        <button type="button" role="tab" aria-selected={active === "all"} className={`cat-tab${active === "all" ? " is-active" : ""}`} onClick={() => select("all")}>
          すべて<sup>{works.length}</sup>
        </button>
        {grouped.map((g) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === g.id}
            key={g.id}
            className={`cat-tab${active === g.id ? " is-active" : ""}`}
            onClick={() => select(g.id)}
          >
            {g.ja}
            <sup>{g.items.length}</sup>
          </button>
        ))}
      </div>

      {active === "all" ? (
        grouped.map((g) => (
          <section className="cat-block" key={g.id} aria-label={g.ja}>
            <div className="cat-block-head">
              <h4>{g.ja}</h4>
              <span>{g.en}</span>
            </div>
            <div className="works-grid">
              {g.items.slice(0, PREVIEW_PER_CATEGORY).map((w, i) => (
                <WorkCard work={w} i={i} key={w.slug} />
              ))}
            </div>
            {g.items.length > PREVIEW_PER_CATEGORY && (
              <div className="works-more">
                <button type="button" className="btn-line" onClick={() => select(g.id)}>
                  {g.ja}の実績をすべて見る（{g.items.length}件）
                  <ChevronDown />
                </button>
              </div>
            )}
          </section>
        ))
      ) : current ? (
        <section className="cat-block" key={current.id} aria-label={current.ja}>
          <div className="cat-block-head">
            <h4>{current.ja}</h4>
            <span>{current.en}</span>
          </div>
          <div className="works-grid">
            {current.items.slice(0, shown).map((w, i) => (
              <WorkCard work={w} i={i} key={w.slug} />
            ))}
          </div>
          {current.items.length > shown && (
            <div className="works-more">
              <button type="button" className="btn-line" onClick={() => setShown((s) => s + PAGE)}>
                もっと見る（残り {current.items.length - shown} 件）
                <ChevronDown />
              </button>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
