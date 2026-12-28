import React, { useEffect, useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import "./index.css";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.body.classList.toggle("light", theme === "light");
    document.body.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The site remains usable when browser storage is unavailable.
    }
  }, [theme]);

  return (
    <Router>
      <Navbar
        isMenuOpen={isMenuOpen}
        toggleMenu={() => setIsMenuOpen((open) => !open)}
        closeMenu={() => setIsMenuOpen(false)}
        toggleTheme={() => setTheme((current) => current === "light" ? "dark" : "light")}
        currentTheme={theme}
      />
      <main>
        <Home />
      </main>
      <Footer />
    </Router>
  );
}

export default App;
