"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { categories, type Work } from "@/data/categories";
import { ChevronLeft, ChevronRight } from "./Icons";

const catName = (id: string) => categories.find((c) => c.id === id)?.ja ?? "";
const domainOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

/** 中央の1枚を大きく見せ、左右に前後の実績を覗かせる無限ループ・自動再生のスライダー */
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
      {title}

      <div className="slider">
        <div
          className="slider-track"
          style={{
            transform: `translateX(calc((100% - var(--slide-w)) / 2 - ${index} * var(--slide-w)))`,
            transition: animate ? "transform 0.8s cubic-bezier(0.47, 0.04, 0.35, 0.98)" : "none",
          }}
          onTransitionEnd={(e) => e.target === e.currentTarget && onEnd()}
        >
          {loop.map((w, i) => {
            const offset = i - index;
            const neighbor = offset === -1 || offset === 1;
            return (
              <article className={`slide${offset === 0 ? " is-current" : ""}`} key={`${w.slug}-${i}`} aria-hidden={offset !== 0}>
                <div
                  className={`slide-visual${neighbor ? " is-neighbor" : ""}`}
                  onClick={neighbor ? () => go(offset as 1 | -1) : undefined}
                >
                  <div className="device">
                    <div className="device-laptop">
                      <div className="device-screen">
                        <div className="device-screen-in">
                          <Image src={`/works/${w.slug}.webp`} alt={`${w.title} のトップページ`} width={1200} height={750} sizes="(max-width: 1023px) 85vw, 640px" />
                        </div>
                      </div>
                      <div className="device-base" />
                    </div>
                    {w.mobile && (
                      <div className="device-phone">
                        <div className="device-phone-in">
                          <Image src={`/works/mobile/${w.slug}.webp`} alt="" width={390} height={845} sizes="(max-width: 1023px) 20vw, 140px" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="slide-info">
                  <p className="slide-client en">{domainOf(w.url)}</p>
                  <a className="slide-title" href={w.url} target="_blank" rel="noopener noreferrer" tabIndex={offset === 0 ? 0 : -1}>
                    {w.title}
                  </a>
                  <div className="slide-tags">
                    <span className="tag">{catName(w.category)}</span>
                    <span className="tag">{w.category === "webapp" ? "Webアプリ開発" : "Web制作"}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="works-controls">
        <button type="button" className="arrow-btn" aria-label="前の実績" onClick={() => go(-1)}>
          <ChevronLeft />
        </button>
        <a href="#works-list" className="view-all">
          VIEW ALL
        </a>
        <button type="button" className="arrow-btn" aria-label="次の実績" onClick={() => go(1)}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
