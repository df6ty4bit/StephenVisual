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
        <span className="eyebrow">PHOTOGRAPHY · VISUAL STORYTELLING</span>
        <h1>Every frame.<br /><em>A feeling that lasts.</em></h1>
        <p>Thoughtful photography for the moments, people and details worth remembering.</p>
        <a href="#portfolio" className="btn">Explore the work <span aria-hidden="true">↗</span></a>
      </div>
      <div className="hero-note"><span>STEPHEN GODWIN</span><span>PHOTOGRAPHER & VISUAL CREATIVE</span></div>
    </section>

    <section className="intro-section">
      <span className="eyebrow">THE ART OF PRESENCE</span>
      <h2>Images with intention.<br /><em>Stories with soul.</em></h2>
      <p>StephenVisual is an independent photography and visual creative brand founded by Stephen Godwin. We create considered images that preserve real emotion, celebrate identity and give every story room to breathe.</p>
      <a className="text-link" href="#about">Discover StephenVisual <span aria-hidden="true">↗</span></a>
    </section>

    <div id="portfolio"><Portfolio /></div>
    <div id="services"><Services /></div>
    <div id="about"><About /></div>
    <div id="contact"><Contact /></div>
  </>
);

export default Home;
