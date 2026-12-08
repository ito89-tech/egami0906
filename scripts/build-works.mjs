// works-urls.txt（URL）・works-meta.json（カテゴリー等の手動設定）・works-capture.json（撮影時に取得したタイトル）
// をまとめて data/works.json を生成します。
// 使い方: node scripts/build-works.mjs
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");

const normalize = (url) =>
  url.trim().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/+$/, "").toLowerCase();
const slugOf = (url) =>
  normalize(url)
    .replace(/\/index\.(php|html?)$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const readJson = async (file, fallback) => {
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch {
    return fallback;
  }
};

/** ページタイトルから「サイト名」らしい部分を取り出す */
function cleanTitle(cap, url) {
  const candidates = [cap?.siteName, cap?.title, cap?.ogTitle].filter(Boolean);
  for (const raw of candidates) {
    const parts = raw
      .split(/\s*[|｜]\s*|\s+[-–—]\s+|\s*／\s*|\s*:\s+|\s*：\s*/)
      .map((s) => s.trim())
      .filter((s) => s && !/^(home|top|トップ|ホーム|トップページ|公式サイト|オフィシャルサイト|official site|official website)$/i.test(s));
    if (!parts.length) continue;
    // 長すぎるキャッチコピーより、短いブランド名らしい要素を優先
    const short = parts.filter((p) => p.length <= 40);
    const pick = (short.length ? short : parts).sort((a, b) => a.length - b.length)[0];
    if (pick && pick.length >= 2) return pick.replace(/【公式】|\[公式\]|（公式）|\(公式\)|公式サイト|公式HP|公式ホームページ/g, "").trim() || pick;
  }
  return normalize(url).split("/")[0];
}

const urls = (await fs.readFile(path.join(here, "works-urls.txt"), "utf8")).split(/\r?\n/).filter((l) => l.trim());
const meta = await readJson(path.join(here, "works-meta.json"), {});
const captured = Object.fromEntries((await readJson(path.join(here, "works-capture.json"), [])).map((c) => [c.slug, c]));

const seen = new Set();
const works = [];
const missing = [];
const hidden = [];
for (const url of urls) {
  const key = normalize(url);
  if (seen.has(key)) continue; // 重複URLは1回だけ掲載
  seen.add(key);
  const slug = slugOf(url);
  if (!meta[slug]?.hidden && !existsSync(path.join(root, "public", "works", `${slug}.webp`))) {
    missing.push(url);
    continue;
  }
  const m = meta[slug] ?? {};
  if (m.hidden) {
    hidden.push(`${url}（${m.hiddenReason ?? "非掲載"}）`);
    continue;
  }
  if (!m.category) console.warn(`カテゴリー未設定: ${slug}`);
  const work = {
    slug,
    url: url.trim(),
    title: m.title ?? cleanTitle(captured[slug], url),
    category: m.category ?? "corporate",
  };
  if (m.featured) work.featured = true;
  if (existsSync(path.join(root, "public", "works", "mobile", `${slug}.webp`))) work.mobile = true;
  works.push(work);
}

await fs.writeFile(path.join(root, "data", "works.json"), JSON.stringify(works, null, 2) + "\n", "utf8");
console.log(`data/works.json: ${works.length} 件（スクリーンショット未取得 ${missing.length} 件 / 非掲載 ${hidden.length} 件）`);
for (const m of missing) console.log(`  未取得: ${m}`);
for (const h of hidden) console.log(`  非掲載: ${h}`);
