// 実績サイトのファーストビューを撮影するスクリプト
// 使い方: node scripts/capture-works.mjs [--only=slug1,slug2] [--concurrency=6]
// 出力: public/works/<slug>.webp と scripts/works-capture.json（タイトル等のメタ情報）
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const metaFile = path.join(here, "works-capture.json");

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  })
);
const concurrency = Number(args.concurrency ?? 6);
const only = args.only ? String(args.only).split(",") : null;
/** 撮影前の待ち時間（ミリ秒）。ローディング画面が長いサイトは --wait=12000 などで再撮影 */
const extraWait = args.wait ? Number(args.wait) : null;
/** --mobile でスマホ表示（public/works/mobile/）を撮影 */
const mobile = Boolean(args.mobile);
/** --channel=chromium で通常版 Chromium の新ヘッドレスモードを使用 */
const channel = args.channel ? String(args.channel) : undefined;

const VIEWPORT = mobile ? { width: 390, height: 845 } : { width: 1440, height: 900 };
const OUT_SIZE = mobile ? { width: 390, height: 845 } : { width: 1200, height: 750 };
const outDir = mobile ? path.join(root, "public", "works", "mobile") : path.join(root, "public", "works");

export function normalize(url) {
  return url
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "")
    .toLowerCase();
}

export function slugOf(url) {
  return normalize(url)
    .replace(/\/index\.(php|html?)$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function loadUrls() {
  const raw = await fs.readFile(path.join(here, "works-urls.txt"), "utf8");
  const seen = new Set();
  const list = [];
  for (const line of raw.split(/\r?\n/)) {
    const url = line.trim();
    if (!url) continue;
    const key = normalize(url);
    if (seen.has(key)) continue; // 重複URLは1回だけ
    seen.add(key);
    list.push({ url, slug: slugOf(url) });
  }
  return list;
}

async function capture(browser, item, attempt) {
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    locale: "ja-JP",
    timezoneId: "Asia/Tokyo",
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: { "Accept-Language": "ja-JP,ja;q=0.9,en;q=0.8" },
    userAgent: mobile
      ? "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
      : "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  });
  const page = await context.newPage();
  const timeout = attempt === 1 ? 45000 : 70000;
  try {
    let response;
    try {
      response = await page.goto(item.url, { waitUntil: "load", timeout });
    } catch {
      // load が終わらないサイトは DOM 構築完了で妥協
      response = await page.goto(item.url, { waitUntil: "domcontentloaded", timeout });
    }
    await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
    // オープニングアニメーションやローディング画面が終わるのを待つ
    await page.waitForTimeout(extraWait ?? (attempt === 1 ? 4500 : 7000));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page
      .addStyleTag({ content: "html::-webkit-scrollbar,body::-webkit-scrollbar{display:none!important}" })
      .catch(() => {});
    await page.waitForTimeout(400);

    const meta = await page.evaluate(() => {
      const pick = (sel) => document.querySelector(sel)?.getAttribute("content")?.trim() || "";
      return {
        title: document.title?.trim() || "",
        siteName: pick('meta[property="og:site_name"]'),
        ogTitle: pick('meta[property="og:title"]'),
        description: pick('meta[name="description"]') || pick('meta[property="og:description"]'),
      };
    });

    const png = await page.screenshot({ type: "png", clip: { x: 0, y: 0, ...VIEWPORT } });
    await sharp(png)
      .resize(OUT_SIZE.width, OUT_SIZE.height, { fit: "cover", position: "top" })
      .webp({ quality: 80 })
      .toFile(path.join(outDir, `${item.slug}.webp`));

    return {
      ...item,
      ok: true,
      status: response?.status() ?? null,
      finalUrl: page.url(),
      ...meta,
    };
  } finally {
    await context.close().catch(() => {});
  }
}

async function main() {
  await fs.mkdir(outDir, { recursive: true });
  let items = await loadUrls();
  if (only) items = items.filter((i) => only.includes(i.slug));

  let previous = {};
  try {
    previous = Object.fromEntries(JSON.parse(await fs.readFile(metaFile, "utf8")).map((m) => [m.slug, m]));
  } catch {}

  console.log(`撮影対象: ${items.length} 件（重複除外後）${mobile ? " [スマホ表示]" : ""}`);
  const browser = await chromium.launch(channel ? { channel } : {});
  const results = { ...previous };
  let done = 0;
  const queue = [...items];

  async function worker() {
    while (queue.length) {
      const item = queue.shift();
      let result;
      for (const attempt of [1, 2]) {
        try {
          result = await capture(browser, item, attempt);
          break;
        } catch (err) {
          result = { ...item, ok: false, error: String(err?.message || err).split("\n")[0] };
        }
      }
      results[item.slug] = result;
      done++;
      console.log(`[${done}/${items.length}] ${result.ok ? "OK " : "NG "} ${item.url}${result.ok ? "" : "  " + result.error}`);
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));
  await browser.close();

  const all = await loadUrls();
  const ordered = all.map((i) => results[i.slug]).filter(Boolean);
  // メタ情報（タイトル等）はPC表示の撮影時のみ更新
  if (!mobile) await fs.writeFile(metaFile, JSON.stringify(ordered, null, 2), "utf8");
  const ng = (mobile ? Object.values(results).filter((r) => items.some((i) => i.slug === r.slug)) : ordered).filter((r) => !r.ok);
  console.log(`完了: 成功 ${ordered.length - ng.length} / 失敗 ${ng.length}`);
  for (const r of ng) console.log(`  NG ${r.url}: ${r.error}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
