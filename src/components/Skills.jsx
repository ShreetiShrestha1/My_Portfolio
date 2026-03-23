import { SKILL_GROUPS } from "../data/data";
import Reveal from "./Reveal";
import "../styles/Skills.css";

export default function Skills({ sectionRef }) {
  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <Reveal>
        <span className="section-label">What I Know</span>
        <h2 className="sec-title">Skills</h2>
        <div className="section-divider" />
      </Reveal>
      <div className="skills-groups">
        {SKILL_GROUPS.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.1}>
            <div className="skill-group">
              <div className="skill-group-header">
                <i className={group.icon} />
                <span className="skill-group-title">{group.category}</span>
                <div className="skill-group-line" />
              </div>
              <div className="skills-grid">
                {group.skills.map((s) => (
                  <div className="skill-card" key={s.name}>
                    <i className={s.icon} />
                    <p>{s.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
