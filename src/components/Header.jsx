import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data/data";
import "../styles/Header.css";

export default function Header({ activeSection, scrollTo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => {
    scrollTo(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="header">
        <div className="logo" onClick={() => scrollTo("home")}>
          <div className="logo-circle">S</div>
          Shreeti <span className="accent">Shrestha</span>
        </div>
        <nav className="navbar">
          {NAV_LINKS.map((id) => (
            <a key={id} className={activeSection === id ? "active" : ""} onClick={() => handleNav(id)}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
        <button className="menu-btn" onClick={() => setMenuOpen(true)}>
          <i className="bx bx-menu" />
        </button>
      </header>

      {/* MOBILE NAV */}
      <div className={`overlay${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)} />
      <nav className={`mobile-nav${menuOpen ? " open" : ""}`}>
        <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button>
        {NAV_LINKS.map((id) => (
          <a key={id} className={activeSection === id ? "active" : ""} onClick={() => handleNav(id)}>
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>
    </>
  );
}
