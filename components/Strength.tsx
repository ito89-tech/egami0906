import Image from "next/image";
import { strengths } from "@/data/skills";
import SectionTitle from "./SectionTitle";

export default function Strength() {
  return (
    <section className="sec" id="strength" data-label="STRENGTH">
      <span className="sec-bar" data-reveal />
      <div className="wrap">
        <SectionTitle en="STRENGTH" ja="選ばれる3つの理由" />
        <ul className="strength-list">
          {strengths.map((s, i) => (
            <li className="strength-item" data-reveal key={s.no} style={{ ["--d" as string]: `${i * 0.12}s` }}>
              <div className="strength-img">
                <Image src={s.image} alt="" width={1600} height={1067} sizes="(max-width: 1023px) 100vw, 33vw" />
              </div>
              <div className="strength-body">
                <p className="strength-no">{s.no}</p>
                <h3 className="strength-title">{s.title}</h3>
                <p className="strength-text">{s.text}</p>
                <p className="strength-foot">— {s.foot}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
