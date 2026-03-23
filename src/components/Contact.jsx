import { useState } from "react";
import emailjs from "@emailjs/browser";
import Reveal from "./Reveal";
import "../styles/Contact.css";

export default function Contact({ sectionRef }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true); setError(false); setSent(false);
    emailjs.send("service_kfkg1lt", "8ozg4tn", {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    }).then(() => {
      setSending(false); setSent(true);
      setFormData({ name: "", email: "", message: "" });
    }).catch(() => { setSending(false); setError(true); });
  };

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <Reveal direction="left">
        <div className="contact-info">
          <span className="section-label">Say Hello</span>
          <h2 className="contact-title">Let's work<br />together</h2>
          <div className="section-divider" />
          <p>I'm currently open to internship opportunities and collaborative projects. Whether you have a question or just want to say hi - feel free to reach out!</p>
          <div className="contact-links">
            <a className="contact-link" href="mailto:shreetishrestha94@gmail.com">
              <div className="contact-icon"><i className="bx bx-envelope" /></div>
              shreetishrestha94@gmail.com
            </a>
            <a className="contact-link" href="https://www.linkedin.com/in/shreeti-shrestha-246201316/" target="_blank" rel="noreferrer">
              <div className="contact-icon"><i className="bx bxl-linkedin" /></div>
              LinkedIn
            </a>
            <a className="contact-link" href="https://github.com/ShreetiShrestha1" target="_blank" rel="noreferrer">
              <div className="contact-icon"><i className="bx bxl-github" /></div>
              GitHub
            </a>
          </div>
        </div>
      </Reveal>
      <Reveal direction="right">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          <input type="email" placeholder="Your Email" value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          <textarea rows="6" placeholder="Your Message" value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
          {sent && <p className="form-msg success"> Message sent! I'll get back to you soon.</p>}
          {error && <p className="form-msg error"> Something went wrong. Please try again.</p>}
          <button type="submit" className="btn-send" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>
      </Reveal>
    </section>
  );
}
