import { site } from "@/data/site";
import HeroByobu from "./HeroByobu";
import Logo from "./Logo";

const lead = [
  ["フロントエンドからバックエンド、インフラまで。", "Webのすべてを一人で担う、フリーランスのフルスタックエンジニアです。"],
  [
    "Webサイト制作・Webアプリ／業務システム開発・AWS / GCP / Azure のクラウド構築を、",
    "ひとつの窓口でまとめてお引き受けし、ビジネスの成長をすばやく確かに支えます。",
  ],
];

export default function Hero() {
  return (
    <section className="mv" id="top" data-label="SCROLL DOWN">
      <HeroByobu />

      <a href="#top" className="logo-fixed">
        <Logo />
        <span className="logo-sub">{site.role.toUpperCase()}</span>
      </a>

      <svg className="mv-svg" viewBox="0 0 1000 250" data-reveal aria-hidden>
        <text
          x="0"
          y="215"
          fontSize="250"
          textLength="990"
          lengthAdjust="spacingAndGlyphs"
          style={{ fontFamily: "var(--font-logo)", fontWeight: 900 }}
        >
          {site.outlineWord}
        </text>
      </svg>

      <div className="wrap">
        <h1 className="mv-title">
          <span className="wipe" data-reveal style={{ ["--d" as string]: "0.1s" }}>
            <em className="g">設</em>計から運用まで、
          </span>
          <br />
          <span className="wipe" data-reveal style={{ ["--d" as string]: "0.4s" }}>
            <em className="g">ま</em>るごと、<em className="g">ひ</em>とりで。
          </span>
        </h1>

        <div className="mv-lead">
          {lead.map((para, i) => (
            <p key={i}>
              {para.map((line, j) => (
                <span key={j}>
                  <span className="wipe" data-reveal style={{ ["--d" as string]: `${0.6 + (i * 2 + j) * 0.1}s` }}>
                    {line}
                  </span>
                  {j < para.length - 1 && <br />}
                </span>
              ))}
            </p>
          ))}
        </div>

        <ul className="mv-badges fade-up" data-reveal style={{ ["--d" as string]: "1.3s" }}>
          {["Frontend", "Backend", "Infrastructure", "AWS", "Google Cloud", "Microsoft Azure"].map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>

      <a href="#about" className="circle-link mv-link">
        プロフィール
        <span className="circle-link-line" />
        <span className="circle-link-ring" />
      </a>
    </section>
  );
}
