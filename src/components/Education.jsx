import { EDUCATION, COURSES, PLATFORMS } from "../data/data";
import Reveal from "./Reveal";
import "../styles/Education.css";

export default function Education({ sectionRef }) {
  return (
    <section className="education" id="education" ref={sectionRef}>
      <Reveal>
        <span className="section-label">My Journey</span>
        <h2 className="sec-title">Education</h2>
        <div className="section-divider" />
      </Reveal>

      <div className="timeline">
        {EDUCATION.map((e, i) => (
          <Reveal key={i} delay={i * 0.15}>
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-top">
                  <span className="timeline-year">{e.year}</span>
                  <span className="timeline-gpa">{e.gpa}</span>
                </div>
                <h3 className="timeline-degree">{e.degree}</h3>
                <p className="timeline-school">{e.school}</p>
                <p className="timeline-desc">{e.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="courses-section">
        <Reveal>
          <div className="courses-header">
            <h3>Courses & Learning</h3>
            <p>Self-driven learning beyond the classroom</p>
          </div>
        </Reveal>
        <div className="courses-grid">
          {COURSES.map((c, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="course-card">
                <div className="course-icon"><i className={c.icon} /></div>
                <div className="course-info">
                  <h4>{c.title}</h4>
                  <span className="course-platform">{c.platform}</span>
                  <p className="course-desc">{c.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="platforms-section">
            <p className="platforms-title">Platforms I Use</p>
            <div className="platforms-grid">
              {PLATFORMS.map((p, i) => (
                <div className="platform-card" key={i}>
                  <div className="platform-icon"><i className={p.icon} /></div>
                  <span className="platform-name">{p.name}</span>
                  <p className="platform-desc">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
