"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { categories, type Work } from "@/data/categories";
import { ChevronLeft, ChevronRight } from "./Icons";

const catName = (id: string) => categories.find((c) => c.id === id)?.ja ?? "";
const domainOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

/** 2枚表示・無限ループ・自動再生のスライダー（現在の1枚だけ拡大表示） */
export default function WorksSlider({ items, title }: { items: Work[]; title: ReactNode }) {
  const n = items.length;
  const loop = [...items, ...items, ...items];
  const [index, setIndex] = useState(n);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const go = useCallback((dir: 1 | -1) => {
    if (busy.current) return;
    busy.current = true;
    setAnimate(true);
    setIndex((i) => i + dir);
  }, []);

  // ループの端に来たら、見た目を変えずに中央のセットへ瞬間移動
  const onEnd = () => {
    busy.current = false;
    if (index >= 2 * n || index < n) {
      setAnimate(false);
      setIndex((i) => (i >= 2 * n ? i - n : i + n));
    }
  };

  useEffect(() => {
    if (!animate) {
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
      return () => cancelAnimationFrame(id);
    }
  }, [animate]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [paused, go]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="sec-head">
        {title}
        <div className="works-controls">
          <button type="button" className="arrow-btn" aria-label="前の実績" onClick={() => go(-1)}>
            <ChevronLeft />
          </button>
          <button type="button" className="arrow-btn" aria-label="次の実績" onClick={() => go(1)}>
            <ChevronRight />
          </button>
          <a href="#works-list" className="view-all">
            VIEW ALL
          </a>
        </div>
      </div>

      <div className="slider">
        <div
          className="slider-track"
          style={{
            transform: `translateX(calc(${-index} * var(--slide-w, 50%)))`,
            transition: animate ? "transform 0.8s cubic-bezier(0.47, 0.04, 0.35, 0.98)" : "none",
          }}
          onTransitionEnd={(e) => e.target === e.currentTarget && onEnd()}
        >
          {loop.map((w, i) => (
            <article className={`slide${i === index ? " is-current" : ""}`} key={`${w.slug}-${i}`} aria-hidden={i !== index && i !== index + 1}>
              <div className="slide-visual">
                <div className="device">
                  <div className="device-laptop">
                    <div className="device-screen">
                      <div className="device-screen-in">
                        <Image src={`/works/${w.slug}.webp`} alt={`${w.title} のトップページ`} width={1200} height={750} sizes="(max-width: 1023px) 90vw, 45vw" />
                      </div>
                    </div>
                    <div className="device-base" />
                  </div>
                  {w.mobile && (
                    <div className="device-phone">
                      <div className="device-phone-in">
                        <Image src={`/works/mobile/${w.slug}.webp`} alt="" width={390} height={845} sizes="12vw" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="slide-info">
                <p className="slide-client en">{domainOf(w.url)}</p>
                <a className="slide-title" href={w.url} target="_blank" rel="noopener noreferrer" tabIndex={i === index ? 0 : -1}>
                  {w.title}
                </a>
                <div className="slide-tags">
                  <span className="tag">{catName(w.category)}</span>
                  <span className="tag">{w.category === "webapp" ? "Webアプリ開発" : "Web制作"}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
