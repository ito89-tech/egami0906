"use client";

import { useState } from "react";
import { skillGroups } from "@/data/skills";
import SectionTitle from "./SectionTitle";

const vertical = [
  { text: "表も、", accent: "表" },
  { text: "裏も、", accent: "裏" },
  { text: "雲の上も。", accent: "雲" },
];

export default function Skills() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  return (
    <section className="sec" id="skills" data-label="SKILLS">
      <span className="sec-bar" data-reveal />
      <div className="wrap skills-grid">
        <div>
          <SectionTitle en="SKILLS" ja="スキル" />
          <p className="skills-lead fade-up" data-reveal>
            画面をつくる<strong>フロントエンド</strong>、仕組みを動かす<strong>バックエンド</strong>、
            それを支える<strong>インフラ</strong>まで。
            <br />
            工程を分けずに一人で完結できる<strong>フルスタック</strong>なスキルセットで、要件に最適な技術を選んで組み合わせます。
          </p>

          <div className="skill-tabs" role="tablist" aria-label="スキル分野">
            {skillGroups.map((g, i) => (
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                key={g.no}
                className={`skill-tab clip${i === active ? " is-active" : ""}`}
                data-reveal
                style={{ ["--d" as string]: `${i * 0.08}s` }}
                onClick={() => setActive(i)}
              >
                <span className="num">Skill {g.no}</span>
                <span className="skill-tab-name">
                  {g.label} / {g.ja}
                </span>
              </button>
            ))}
          </div>

          <div className="skill-panel" role="tabpanel" key={group.no}>
            <div className="skill-panel-head">
              <b>{group.label}</b>
              <span>{group.ja}</span>
            </div>
            <ul className="skill-items">
              {group.items.map((item, i) => (
                <li key={item} style={{ ["--i" as string]: i }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="skills-vertical" aria-label="表も、裏も、雲の上も。">
          {vertical.map((v, i) => (
            <span className="wipe-v" data-reveal key={v.text} style={{ ["--d" as string]: `${i * 0.2}s` }} aria-hidden>
              <em className="g">{v.accent}</em>
              {v.text.slice(v.accent.length)}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
