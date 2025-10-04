import React, { useEffect, useState } from "react";
import "../style/NavBar.css";

import WhiteLogo from "../assets/White_LOGO.svg";
import BlueLogo from "../assets/Blue_LOGO.svg";

const Navbar = () => {
  const [useWhiteLogo, setUseWhiteLogo] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    const hero = document.getElementById("heroSection");
    const services = document.getElementById("servicesSection");

    const observer = new IntersectionObserver(
      (entries) => {
        const isHeroVisible = entries.find(entry => entry.target.id === "heroSection" && entry.isIntersecting);
        const isServicesVisible = entries.find(entry => entry.target.id === "servicesSection" && entry.isIntersecting);

        if (isHeroVisible || isServicesVisible) {
          setUseWhiteLogo(true);
        } else {
          setUseWhiteLogo(false);
        }
      },
      { threshold: 0.3 }
    );

    if (hero) observer.observe(hero);
    if (services) observer.observe(services);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "glass" : ""}`}>
      <div className="logo-container" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <img src={useWhiteLogo ? WhiteLogo : BlueLogo} alt="Logo" />
      </div>
      <div className="nav-button">
        <button onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>
          Let's Talk
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
