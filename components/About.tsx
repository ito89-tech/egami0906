import Image from "next/image";
import { site } from "@/data/site";

export default function About() {
  const [first, last] = site.nameEn.split(" ");
  return (
    <section className="about" id="about" data-label="PROFILE">
      <div className="about-visual" data-reveal>
        <div className="about-bg">
          <Image src="/images/about.jpg" alt="夜のワークスペース" width={1600} height={1068} sizes="(max-width: 1023px) 100vw, 70vw" />
        </div>
        <p className="about-title">
          <span>{first}</span>
          <br />
          <span style={{ ["--d" as string]: "0.8s" }}>{last}</span>
        </p>
        <p className="about-box">なにを、つくろう？</p>
      </div>
      <p className="about-text">
        {site.roleJa}の{site.nameJa}です。Webサイト、業務システム、クラウド基盤……技術で解決できることはたくさんあります。
        <br />
        「こんなこと、できるかな？」というアイデアの段階から、一緒に考えてカタチにしていきます。
      </p>
    </section>
  );
}
