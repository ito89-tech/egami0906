import Image from "next/image";
import { site } from "@/data/site";

export default function About() {
  const [first, last] = site.nameEn.split(" ");
  return (
    <section className="about" id="about" data-label="PROFILE">
      <div className="wrap">
        <div className="about-visual" data-reveal>
          <div className="about-bg">
            <Image src="/images/about.jpg" alt="夜のワークスペース" width={1600} height={1068} sizes="(max-width: 1023px) 100vw, 960px" />
          </div>
          <p className="about-title">
            <span>{first}</span>
            <span style={{ ["--d" as string]: "0.8s" }}>{last}</span>
          </p>
          <p className="about-box">なにを、つくろう？</p>
        </div>
        <p className="about-name fade-up" data-reveal>
          {site.nameJa}
          <small>{site.roleJa}</small>
        </p>
        <p className="about-text fade-up" data-reveal style={{ ["--d" as string]: "0.15s" }}>
          Webサイト、業務システム、クラウド基盤……技術で解決できることはたくさんあります。
          <br />
          「こんなこと、できるかな？」というアイデアの段階から、一緒に考えてカタチにしていきます。
        </p>
      </div>
    </section>
  );
}
