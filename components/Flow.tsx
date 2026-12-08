import { flowSteps } from "@/data/skills";

export default function Flow() {
  return (
    <section className="flow" id="flow" data-label="FLOW">
      <div className="wrap">
        <h2 className="flow-title">
          ご依頼の流れ<small>FLOW</small>
        </h2>
        <ol className="flow-list">
          {flowSteps.map((s, i) => (
            <li className="flow-item fade-up" data-reveal key={s.no} style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <p className="flow-item-no">STEP {s.no}</p>
              <h3 className="flow-item-title">{s.title}</h3>
              <p className="flow-item-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
