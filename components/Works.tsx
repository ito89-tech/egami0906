import worksData from "@/data/works.json";
import type { Work } from "@/data/categories";
import SectionTitle from "./SectionTitle";
import WorksGallery from "./WorksGallery";
import WorksSlider from "./WorksSlider";

const works = worksData as Work[];

export default function Works() {
  const featured = works.filter((w) => w.featured);
  return (
    <section className="sec" id="works" data-label="WORKS">
      <span className="sec-bar" data-reveal />
      <div className="wrap">
        <WorksSlider items={featured} title={<SectionTitle en="WORKS" ja="実績" />} />
        <p className="sec-desc fade-up" data-reveal>
          飲食・小売・建築・観光から、IT企業・教育機関、自社開発のWebアプリまで。
          業種を問わず、これまでに手がけたWebサイト・システムの一部をカテゴリー別にご紹介します。
        </p>
        <WorksGallery works={works} />
      </div>
    </section>
  );
}
