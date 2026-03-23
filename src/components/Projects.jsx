import { useState, useRef } from "react";
import { PROJECTS, PROJECTS_PER_PAGE } from "../data/data";
import Reveal from "./Reveal";
import "../styles/Projects.css";

export default function Projects({ sectionRef }) {
  const [currentPage, setCurrentPage] = useState(1);
  const topRef = useRef(null);
  const totalPages = Math.ceil(PROJECTS.length / PROJECTS_PER_PAGE);
  const currentProjects = PROJECTS.slice(
    (currentPage - 1) * PROJECTS_PER_PAGE,
    currentPage * PROJECTS_PER_PAGE
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="projects" id="projects" ref={(el) => { sectionRef(el); topRef.current = el; }}>
      <Reveal>
        <span className="section-label">My Work</span>
        <h2 className="sec-title">Projects</h2>
        <div className="section-divider" />
      </Reveal>

      <div className="projects-grid">
        {currentProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <div className="project-card">
              <div className="project-img">
                <img src={p.img} alt={p.title} />
                <div className="project-overlay">
                  {p.demo ? (
                    <a className="overlay-btn overlay-btn-demo" href={p.demo} target="_blank" rel="noreferrer">
                      <i className="bx bx-link-external" /> Live Demo
                    </a>
                  ) : (
                    <span className="overlay-btn overlay-btn-demo overlay-btn-disabled">
                      <i className="bx bx-link-external" /> No Demo
                    </span>
                  )}
                  <a className="overlay-btn overlay-btn-github" href={p.github} target="_blank" rel="noreferrer">
                    <i className="bx bxl-github" /> GitHub
                  </a>
                </div>
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
                <div className="project-title">{p.title}</div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-links-row">
                  {p.demo ? (
                    <a className="project-link-btn demo" href={p.demo} target="_blank" rel="noreferrer">
                      <i className="bx bx-link-external" /> Live Demo
                    </a>
                  ) : (
                    <span className="project-link-btn demo disabled">
                      <i className="bx bx-link-external" /> Live Demo
                    </span>
                  )}
                  <a className="project-link-btn github" href={p.github} target="_blank" rel="noreferrer">
                    <i className="bx bxl-github" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="pagination">
        <button className="page-arrow left" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
          <i className="bx bx-chevron-left" />
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i + 1} className={`page-btn${currentPage === i + 1 ? " active" : ""}`} onClick={() => handlePageChange(i + 1)}>
            {i + 1}
          </button>
        ))}
        <button className="page-arrow" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
          <i className="bx bx-chevron-right" />
        </button>
        <span className="page-info">Page {currentPage} of {totalPages}</span>
      </div>
    </section>
  );
}
