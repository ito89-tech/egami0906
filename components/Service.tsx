import Image from "next/image";
import { services } from "@/data/skills";
import { IconApp, IconCloud, IconOps, IconWeb } from "./Icons";
import SectionTitle from "./SectionTitle";

const icons = { web: IconWeb, app: IconApp, cloud: IconCloud, ops: IconOps };

export default function Service() {
  return (
    <section className="sec" id="service" data-label="SERVICE">
      <span className="sec-bar" data-reveal />
      <div className="wrap service-grid">
        <div>
          <SectionTitle en="SERVICE" ja="サービス" />
          <div className="service-img mono" data-reveal>
            <Image src="/images/service.jpg" alt="モニターが並ぶ制作デスク" width={1600} height={1067} sizes="(max-width: 1023px) 100vw, 55vw" />
          </div>
          <p className="service-copy">
            <span className="wipe" data-reveal>
              <em className="g">サ</em>イト制作から
            </span>
            <br />
            <span className="wipe" data-reveal style={{ ["--d" as string]: "0.1s" }}>
              クラウドの構築・運用まで、
            </span>
            <br />
            <span className="wipe" data-reveal style={{ ["--d" as string]: "0.2s" }}>
              「<em className="g">これ、頼める？</em>」に
            </span>
            <br />
            <span className="wipe" data-reveal style={{ ["--d" as string]: "0.3s" }}>
              <em className="g">ぜ</em>んぶ応えます。
            </span>
          </p>
          <p className="service-text fade-up" data-reveal style={{ ["--d" as string]: "0.3s" }}>
            デザインを形にするコーディング、業務を効率化するシステム開発、
            <br />
            そして安定して動き続けるインフラづくりまで。工程ごとに外注先を探す必要はありません。
            <br />
            必要なところだけのスポット対応も、企画段階からの丸ごとお任せも柔軟に承ります。
          </p>
          <div className="service-more">
            <a href="#stack" className="circle-link">
              技術スタックを見る
              <span className="circle-link-line" />
              <span className="circle-link-ring" />
            </a>
          </div>
        </div>

        <ul className="service-list">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li className="service-item" key={s.no}>
                <div className="service-item-icon clip" data-reveal style={{ ["--d" as string]: `${i * 0.1}s` }}>
                  <span className="num">{s.no}</span>
                  <Icon />
                </div>
                <div className="clip" data-reveal style={{ ["--d" as string]: `${0.15 + i * 0.1}s` }}>
                  <p className="service-item-lead">{s.lead}</p>
                  <h3 className="service-item-title">{s.title}</h3>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
