import React from "react";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <a className="footer-brand" href="#home">StephenVisual<span>.</span></a>
      <p>Thoughtful photography. Timeless stories.</p>
      <a className="footer-social" href="https://www.facebook.com/share/19dhUFFxmG/" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} StephenVisual. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </div>
  </footer>
);

export default Footer;
