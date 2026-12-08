"use client";

import { useEffect } from "react";

/**
 * data-reveal 属性を持つ要素が画面に入ったら data-shown 属性を付けるだけの監視役。
 * class ではなく React が管理しない属性を使うので、再描画（タブ切り替え等）で状態が消えません。
 * 後から描画される要素（実績のカテゴリー切り替えなど）も MutationObserver で拾います。
 */
export default function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );

    const selector = "[data-reveal]:not([data-shown])";
    const watch = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el) => io.observe(el));
    };
    watch(document);

    const mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(selector)) io.observe(node);
          watch(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
