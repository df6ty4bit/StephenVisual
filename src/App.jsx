import React, { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import "./index.css";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <Navbar
        isMenuOpen={isMenuOpen}
        toggleMenu={() => setIsMenuOpen((open) => !open)}
        closeMenu={() => setIsMenuOpen(false)}
      />
      <main>
        <Home />
      </main>
      <Footer />
    </Router>
  );
}

export default App;
