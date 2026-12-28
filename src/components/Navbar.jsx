import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes, faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import logoPlaceholder from "../assets/teammembers/stephen.jpg";
import "./Navbar.css";

const Navbar = ({ isMenuOpen, toggleMenu, closeMenu, toggleTheme, currentTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    closeMenu();
  };

  const links = [
    ["Home", "home"],
    ["Portfolio", "portfolio"],
    ["Services", "services"],
    ["About", "about"],
    ["Contact", "contact"],
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} aria-label="Main navigation">
      <div className="navbar-brand">
        <a href="#home" onClick={(event) => { event.preventDefault(); scrollToSection("home"); }} aria-label="StephenVisual home">
          <img src={logoPlaceholder} alt="" className="logo-img" />
          <span className="header-name">StephenVisual<span className="brand-period">.</span></span>
        </a>
      </div>
      <div className="navbar-controls">
        <button className="theme-toggle-button" onClick={toggleTheme} aria-label={`Switch to ${currentTheme === "light" ? "dark" : "light"} theme`} type="button">
          <FontAwesomeIcon icon={currentTheme === "light" ? faMoon : faSun} />
        </button>
        <button className="menu-icon" onClick={toggleMenu} aria-expanded={isMenuOpen} aria-controls="primary-navigation" aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} type="button">
          <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
        </button>
      </div>
      <ul id="primary-navigation" className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
        {links.map(([label, id]) => (
          <li key={id}><a href={`#${id}`} onClick={(event) => { event.preventDefault(); scrollToSection(id); }}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
