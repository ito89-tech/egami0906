import Image from "next/image";
import worksData from "@/data/works.json";
import type { Work } from "@/data/categories";
import ByobuDrag from "./ByobuDrag";

/**
 * ファーストビューの背景：これまでの実績のファーストビューを屏風のように並べる。
 * 2件で1扇。隣り合う扇の色味が近くならない順に並べています。
 * 件数は4の倍数にしてください（扇の数が偶数でないと、ループのつなぎ目で折れ方がずれます）。
 */
const picks = [
  "kogashibutter-com",
  "kabukato-com",
  "iroha-shiga-jp",
  "bbqkimura-com",
  "saiyo-sme-co-jp-graduate-23",
  "tsukiji-sushiko-com",
  "balmuda-com-jp",
  "suu-haa-jp",
  "cajyulabo-jp",
  "ju-ren-jp",
  "100th-craypas-co-jp",
  "hodaigi-camp-jp",
  "f-ichibankan-com",
  "goodpatch-com",
  "sanch-gondo-jp",
  "fabrica-inc-jp",
  "lemonsour-jp",
  "kumanofude-com",
  "mcfoods-co-jp-mabroc",
  "flower-valentine-com",
  "dpd105-com",
  "i-freek-co-jp",
  "imo-itsumo-com",
  "blumenstrauss-jp",
  "es-cinnamon-cafe",
  "skm-ad-com",
  "sandanbeki-com",
  "wataru-co-jp",
  "4w1h-jp",
  "yojiya-co-jp",
  "sukusukuball-jp",
  "popo-q-co-jp",
];

const works = worksData as Work[];
const shots = picks.map((slug) => {
  const work = works.find((w) => w.slug === slug);
  if (!work) throw new Error(`HeroByobu: 実績 "${slug}" が data/works.json にありません`);
  return work;
});

const panels: Work[][] = [];
for (let i = 0; i < shots.length; i += 2) panels.push(shots.slice(i, i + 2));

export default function HeroByobu() {
  // 同じ並びを2周分描いて、横に流れ続けてもつなぎ目が見えないようにする
  const loop = [...panels, ...panels];
  // data-reveal：見出しの文字と同じタイミングで data-shown が付き、
  // 文字のアニメーションが終わるのを待ってから屏風が動き出す（app/globals.css の --start）
  return (
    <>
      <div className="byobu" data-reveal aria-hidden>
        <div className="byobu-track" style={{ ["--n" as string]: panels.length }}>
          {loop.map((pair, i) => (
            <div className="byobu-panel" key={i} style={{ ["--i" as string]: i }}>
              {pair.map((w) => (
                <Image
                  key={w.slug}
                  src={`/works/${w.slug}.webp`}
                  alt=""
                  width={1200}
                  height={750}
                  sizes="(max-width: 767px) 170px, (max-width: 1023px) 230px, 300px"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="byobu-veil" />
      </div>

      {/* マウスでの操作の案内（マウスで操作できる環境だけ表示。一度ドラッグすると消える） */}
      <p className="byobu-hint" aria-hidden>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3" />
        </svg>
        <b>DRAG</b>
        <span>左右で送る ／ 上下で開き具合を調整</span>
      </p>

      {/* 自動の流れとマウス・タッチでの操作 */}
      <ByobuDrag />
    </>
  );
}
