import "../styles/Home.css";

export default function Home({ sectionRef, scrollTo }) {
  return (
    <section className="home" id="home" ref={sectionRef}>
      <div className="home-rectangle" />
      <div className="home-content">
        <span className="badge-tag">✦ Full Stack Developer in the Making ✦</span>
        <h3>Hi, I'm</h3>
        <h1><span className="accent">Shreeti</span></h1>
        <div className="home-img-mobile">
          <div className="home-img">
            <img src="assets/image.jpg" alt="Shreeti" />
          </div>
        </div>
        <p>A passionate Computer Engineering student building real-world full stack applications - one project at a time.</p>
        <div className="social-icons">
          <a href="https://www.linkedin.com/in/shreeti-shrestha-246201316/" target="_blank" rel="noreferrer"><i className="bx bxl-linkedin" /></a>
          <a href="https://github.com/ShreetiShrestha1" target="_blank" rel="noreferrer"><i className="bx bxl-github" /></a>
          <a href="#" target="_blank" rel="noreferrer"><i className="bx bxl-instagram" /></a>
        </div>
        <div className="home-btns">
          <button className="btn btn-outline" onClick={() => scrollTo("projects")}>View My Work</button>
          <button className="btn" onClick={() => scrollTo("contact")}>Get in Touch</button>
        </div>
      </div>
      <div className="home-img-wrap">
        <div className="home-img">
          <img src="assets/image.jpg" alt="Shreeti" />
        </div>
      </div>
    </section>
  );
}
