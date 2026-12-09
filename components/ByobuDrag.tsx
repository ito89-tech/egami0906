"use client";

import { useEffect } from "react";

/**
 * ファーストビューの屏風（HeroByobu）を動かす役。
 * - 屏風が開き終わったら、ゆっくり左へ流し続ける
 * - マウスで左右にドラッグすると屏風を送れる（離すと少し惰性で進む）
 * - マウスで上下にドラッグすると開き具合（折れ角）を変えられる。上で開き、下で深く折れる
 * - タッチ操作では左右のスワイプだけを受け付け、上下はページのスクロールに任せる
 * 見た目は CSS 側（app/globals.css の .byobu）で、ここでは --u と --fold-base を書き換えるだけ。
 */

/** 自動で流れる速さ（扇/秒） */
const AUTO_SPEED = 1 / 7;
/** 上下のドラッグで変えられる折れ角の範囲（度） */
const FOLD_MIN = 12;
const FOLD_MAX = 50;
/** 上下に1px動かしたときに変わる角度（度） */
const FOLD_PER_PX = 0.15;
/** 惰性の減り方（大きいほど早く止まる） */
const FRICTION = 3.5;
/** ドラッグを始めない要素（リンクやボタンはそのまま押せるように） */
const INTERACTIVE = "a, button, input, textarea, select, label, [role='button']";

type Drag = {
  id: number;
  mouse: boolean;
  axis: "x" | "y" | null;
  x0: number;
  y0: number;
  x: number;
  y: number;
  t: number;
};

export default function ByobuDrag() {
  useEffect(() => {
    const byobu = document.querySelector<HTMLElement>(".byobu");
    const track = byobu?.querySelector<HTMLElement>(".byobu-track");
    const hero = byobu?.closest<HTMLElement>(".mv");
    if (!byobu || !track || !hero) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const n = Number(track.style.getPropertyValue("--n")) || 16;
    const css = getComputedStyle(byobu);
    let pw = parseFloat(css.getPropertyValue("--pw")) || 300;
    let fold = parseFloat(css.getPropertyValue("--fold-end")) || 30;

    let u = 0; // 流れた量（扇の枚数単位）
    let vel = 0; // 惰性の速さ（扇/秒）
    let autoOn = false; // 屏風が開き終わったら true
    let autoRamp = 0; // 流れ始めを1秒かけてなめらかにする
    let drag: Drag | null = null;
    let shownU = "";
    let shownFold = "";

    const stepPx = () => pw * Math.cos((fold * Math.PI) / 180);

    const render = () => {
      u = ((u % n) + n) % n; // 同じ並びを2周分描いているので、n 扇ごとに巻き戻してもつなぎ目は見えない
      const nextU = u.toFixed(4);
      const nextFold = `${fold.toFixed(2)}deg`;
      if (nextU !== shownU) track.style.setProperty("--u", (shownU = nextU));
      if (nextFold !== shownFold) track.style.setProperty("--fold-base", (shownFold = nextFold));
    };

    // ---- 自動の流れと惰性（ファーストビューが見えている間だけ動かす） ----
    let raf = 0;
    let last = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
      last = t;
      if (!drag) {
        const still = reduce.matches;
        if (autoOn && !still) autoRamp = Math.min(1, autoRamp + dt);
        u += (vel + (still ? 0 : AUTO_SPEED * autoRamp)) * dt;
        vel *= Math.exp(-FRICTION * dt);
        if (Math.abs(vel) < 0.002) vel = 0;
      }
      render();
    };
    const start = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(hero);

    // 開くアニメーション（CSS）が終わったら流し始める。動きを減らす設定ではアニメーション自体がないので流さない
    const onOpenEnd = (e: AnimationEvent) => {
      if (e.animationName === "byobu-open") autoOn = true;
    };
    track.addEventListener("animationend", onOpenEnd);
    if (track.getAnimations().some((a) => (a as CSSAnimation).animationName === "byobu-open" && a.playState === "finished")) {
      autoOn = true;
    }

    // ---- ドラッグ ----
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as Element).closest(INTERACTIVE)) return;
      const mouse = e.pointerType === "mouse";
      drag = { id: e.pointerId, mouse, axis: null, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: e.timeStamp };
      vel = 0;
      if (mouse) e.preventDefault();
      try {
        hero.setPointerCapture(e.pointerId); // 指やカーソルがファーストビューの外へ出てもドラッグを続ける
      } catch {
        // すでに離されたポインターなどでは掴めないが、ドラッグ自体は続けられる
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.axis) {
        // 少し動いてから、左右・上下のどちらを動かすかを決める（タッチは左右のみ）
        const tx = e.clientX - drag.x0;
        const ty = e.clientY - drag.y0;
        if (Math.hypot(tx, ty) < 6) return;
        drag.axis = !drag.mouse || Math.abs(tx) >= Math.abs(ty) ? "x" : "y";
        hero.classList.add("is-grabbing");
        hero.setAttribute("data-byobu-used", "");
      }
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      const dt = Math.max(e.timeStamp - drag.t, 1) / 1000;
      if (drag.axis === "x") {
        const du = -dx / stepPx();
        u += du;
        vel = vel * 0.5 + (du / dt) * 0.5;
      } else {
        fold = Math.min(FOLD_MAX, Math.max(FOLD_MIN, fold + dy * FOLD_PER_PX));
      }
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.t = e.timeStamp;
      render();
    };
    const onEnd = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const paused = e.timeStamp - drag.t > 100; // 止めてから離したときは惰性をつけない
      if (drag.axis !== "x" || paused || e.type === "pointercancel" || reduce.matches) vel = 0;
      vel = Math.max(-3, Math.min(3, vel));
      drag = null;
      hero.classList.remove("is-grabbing");
    };
    // ドラッグ中に文字が選択されたり、画像を掴んでしまったりしないように
    const onSelect = (e: Event) => {
      if (drag?.mouse) e.preventDefault();
    };
    const onResize = () => {
      pw = parseFloat(getComputedStyle(byobu).getPropertyValue("--pw")) || pw;
    };

    hero.addEventListener("pointerdown", onDown);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerup", onEnd);
    hero.addEventListener("pointercancel", onEnd);
    hero.addEventListener("selectstart", onSelect);
    hero.addEventListener("dragstart", onSelect);
    window.addEventListener("resize", onResize);
    hero.setAttribute("data-byobu-drag", "");

    return () => {
      stop();
      io.disconnect();
      track.removeEventListener("animationend", onOpenEnd);
      hero.removeEventListener("pointerdown", onDown);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerup", onEnd);
      hero.removeEventListener("pointercancel", onEnd);
      hero.removeEventListener("selectstart", onSelect);
      hero.removeEventListener("dragstart", onSelect);
      window.removeEventListener("resize", onResize);
      hero.removeAttribute("data-byobu-drag");
      hero.classList.remove("is-grabbing");
    };
  }, []);

  return null;
}
