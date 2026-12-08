import Image from "next/image";
import { clouds, otherPlatforms } from "@/data/skills";
import SectionTitle from "./SectionTitle";

export default function Cloud() {
  return (
    <section className="sec" id="cloud" data-label="CLOUD">
      <span className="sec-bar" data-reveal />
      <div className="wrap">
        <SectionTitle en="CLOUD" ja="インフラ・クラウド" />

        <div className="cloud-hero" data-reveal>
          <div className="cloud-hero-bg">
            <Image src="/images/cloud.jpg" alt="" width={1600} height={920} sizes="100vw" />
          </div>
          <div className="cloud-hero-copy">
            <p>
              AWS も、GCP も、Azure も。
              <br />
              インフラは選ばない。
            </p>
            <p>
              主要3大クラウドはもちろん、PaaS・レンタルサーバー・オンプレミスまで、
              <br />
              あらゆるインフラサービスで設計・構築・移行・運用に対応します。
            </p>
          </div>
        </div>

        <div className="cloud-grid">
          {clouds.map((c, i) => (
            <article className="cloud-card fade-up" data-reveal key={c.name} style={{ ["--d" as string]: `${i * 0.12}s` }}>
              <h3 className="cloud-card-name">{c.name}</h3>
              <p className="cloud-card-full">{c.full}</p>
              <ul>
                {c.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="cloud-other fade-up" data-reveal>
          <h4>その他の対応インフラ</h4>
          <ul>
            {otherPlatforms.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
