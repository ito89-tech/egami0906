"use client";

import { useEffect, useState } from "react";
import { navItems, site } from "@/data/site";
import { ChevronUp, IconCode, IconGrid } from "./Icons";
import Logo from "./Logo";

/** 右側の縦型ナビ・スマホ用ヘッダー・全画面メニューをまとめたもの */
export default function SideNav() {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("SCROLL DOWN");

  // 画面中央にあるセクション名をサイドバーに表示
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-label]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setLabel((entry.target as HTMLElement).dataset.label || "");
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  const burger = (
    <button
      type="button"
      className={`side-burger${open ? " is-open" : ""}`}
      aria-label={open ? "メニューを閉じる" : "メニューを開く"}
      aria-expanded={open}
      aria-controls="global-menu"
      onClick={() => setOpen((v) => !v)}
    >
      <i />
      <i />
    </button>
  );

  return (
    <>
      <aside className="side" aria-label="サイドナビゲーション">
        <div className="side-top">
          <span className="side-scroll" aria-hidden />
          <p className="side-label" aria-live="polite">
            <span key={label}>{label}</span>
          </p>
          {burger}
        </div>
        <a className="side-accent" href="#works" onClick={close}>
          <IconGrid />
          <span>Works</span>
        </a>
        <a className="side-accent" href="#skills" onClick={close}>
          <IconCode />
          <span>Skills</span>
        </a>
        <a className="side-top-btn" href="#top" aria-label="ページの先頭へ" onClick={close}>
          <ChevronUp />
        </a>
      </aside>

      <header className={`sp-head${open ? " is-open" : ""}`}>
        <a href="#top" onClick={close}>
          <Logo />
        </a>
        {burger}
      </header>

      <div id="global-menu" className={`menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="menu-in">
          <a href="#top" onClick={close} tabIndex={open ? 0 : -1}>
            <Logo />
          </a>
          <div className="menu-cols">
            <ul className="menu-main">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={close} tabIndex={open ? 0 : -1}>
                    {item.label}
                    <small>{item.ja}</small>
                  </a>
                </li>
              ))}
            </ul>
            <div className="menu-side">
              <p>{site.nameEn}</p>
              <p className="menu-role">
                {site.roleJa}
                <br />
                フロントエンドからインフラまで、ワンストップで対応します。
              </p>
              <div className="menu-chips">
                {["Frontend", "Backend", "Infrastructure", "AWS", "Google Cloud", "Azure"].map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <svg className="menu-outline" viewBox="0 0 1000 250" aria-hidden>
          <text x="0" y="215" fontSize="250" textLength="990" lengthAdjust="spacingAndGlyphs" style={{ fontFamily: "var(--font-logo)", fontWeight: 900 }}>
            {site.outlineWord}
          </text>
        </svg>
      </div>
    </>
  );
}
