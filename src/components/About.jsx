import Reveal from "./Reveal";
import "../styles/About.css";

export default function About({ sectionRef, scrollTo }) {
  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="about-rectangle" />
      <Reveal direction="left">
        <div className="about-img">
          <img src="assets/image.jpg" alt="Shreeti" />
        </div>
      </Reveal>
      <Reveal direction="right">
        <div className="about-content">
          <span className="section-label">About Me</span>
          <h2 className="about-title">Passionate about building things that matter</h2>
          <div className="section-divider" />
          <p>Hey! I'm Shreeti - a 3rd year Computer Engineering student at Himalaya College of Engineering. I genuinely enjoy the process of turning an idea into something real and functional, whether that's a web app, a game, or a simple tool that solves a problem.</p>
          <p>I've been working with Python, Django and React, and I love how full stack development lets me work on both the logic and the experience. I'm always picking up something new - lately that's been getting better with databases and REST APIs.</p>
          <div className="about-stats">
            <div><h3><span className="accent">6+</span></h3><p>Projects</p></div>
            <div><h3><span className="accent">2+</span></h3><p>Years</p></div>
            <div><h3><span className="accent">BCT</span></h3><p>Engineering</p></div>
          </div>
          <button className="btn" onClick={() => scrollTo("projects")}>View My Projects</button>
        </div>
      </Reveal>
    </section>
  );
}
