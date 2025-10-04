import React from "react";
import "../style/Footer.css";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/Blue_LOGO.svg"; 
const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Row */}
      <div className="footer-top">
        <img src={logo} alt="SoftCost Logo" className="footer-logo" />

        <div className="footer-social">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      {/* Divider */}
      <hr />

      {/* Bottom Row */}
      <div className="footer-bottom">
        <p>SoftCost.Dev © 2025</p>
      </div>
    </footer>
  );
};

export default Footer;
