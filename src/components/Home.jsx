import React from "react";
import "./Home.css";
import Portfolio from "./Portfolio";
import Services from "./Services";
import About from "./About";
import Contact from "./Contact";

const Home = () => (
  <>
    <section className="hero-section" id="home">
      <div className="hero-copy">
        <span className="eyebrow">WEDDINGS · PORTRAITS · STORIES</span>
        <h1>The day goes by.<br /><em>The feeling stays.</em></h1>
        <p>Timeless wedding photography for the moments, people and little in-between details that make your story yours.</p>
        <div className="hero-actions">
          <a href="#portfolio" className="btn">Explore the stories <span aria-hidden="true">↗</span></a>
          <a href="#contact" className="hero-secondary-link">Enquire about your date <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-note"><span>STEPHEN GODWIN</span><span>WEDDING & PORTRAIT PHOTOGRAPHER</span></div>
      <span className="hero-index" aria-hidden="true">01 / 05</span>
    </section>

    <section className="intro-section">
      <span className="eyebrow">FOR THE MOMENTS THAT MATTER</span>
      <h2>Your story, honestly told.<br /><em>Beautifully remembered.</em></h2>
      <p>StephenVisual is an independent photography brand founded by Stephen Godwin. We document weddings and celebrations with a calm, thoughtful eye — preserving the emotion, culture and details that make every occasion unforgettable. Portraits, events and select creative commissions remain part of our wider practice.</p>
      <a className="text-link" href="#about">Meet the photographer <span aria-hidden="true">↗</span></a>
    </section>

    <div id="portfolio"><Portfolio /></div>
    <div id="services"><Services /></div>
    <div id="about"><About /></div>
    <div id="contact"><Contact /></div>
  </>
);

export default Home;
