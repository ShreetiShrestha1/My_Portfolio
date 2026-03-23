import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { NAV_LINKS } from "./data/data";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles/Global.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const sectionRefs = useRef({});

  useEffect(() => {
    emailjs.init("042eJXbo2uliLng9G");
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      NAV_LINKS.forEach((id) => {
        const el = sectionRefs.current[id];
        if (el) {
          const top = el.offsetTop - 180;
          if (scrollY >= top && scrollY < top + el.offsetHeight) {
            setActiveSection(id);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
  };

  const setRef = (id) => (el) => {
    sectionRefs.current[id] = el;
  };

  return (
    <>
      <Header activeSection={activeSection} scrollTo={scrollTo} />
      <Home sectionRef={setRef("home")} scrollTo={scrollTo} />
      <About sectionRef={setRef("about")} scrollTo={scrollTo} />
      <Projects sectionRef={setRef("projects")} />
      <Skills sectionRef={setRef("skills")} />
      <Education sectionRef={setRef("education")} />
      <Contact sectionRef={setRef("contact")} />
      <Footer />
    </>
  );
}
