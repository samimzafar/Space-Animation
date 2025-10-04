import React from "react";
import { Typewriter } from "react-simple-typewriter";
import robot from "../assets/robot.webp";
import "../style/HeroSection.css";
import AnimatedDots from "./AnimatedDots";
const HeroSection = () => {
    const scrollToContact = () => {
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="hero-section" id="heroSection">
      <AnimatedDots />
      <div className="hero-content">
        <div className="hero-text">
          <div className="text-wrapper">
            <h3 className="text">You've Found the Right Team</h3>
            <h1>
              We shape your <br />
              <span className="animated-text">
                <Typewriter
                  words={["Software", "Mobile app", "Website", "Brand", "AI solutions"]}
                  loop
                  cursor
                  cursorStyle="|"
                  typeSpeed={100}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </span>
            </h1>
            <p>
            We create digital solutions that are easy to use, built to last, and help your business grow.
            </p>
            <div className="contact-button">
              <button onClick={scrollToContact}>Contact Us</button>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img src={robot} alt="Robot" className="robot-img" />
          <div className="white-dome" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
