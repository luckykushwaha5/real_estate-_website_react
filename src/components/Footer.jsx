import React, { forwardRef } from "react";
import { Instagram, Linkedin } from "lucide-react";
import { SECTIONS } from "../utils/constants";
import "../styles/footer.css";

const Footer = forwardRef(function Footer({ isVisible }, ref) {
  const year = new Date().getFullYear();

  return (
    <footer
      id={SECTIONS.FOOTER}
      ref={ref}
      className={`site-footer reveal fade-up ${isVisible ? "visible" : ""}`}
    >
      <div className="container">
        {/* Top lists */}
        <div className="footer-lists">
          <div className="footer-list">
            <h4 className="footer-heading">Residential</h4>
            <ul>
              <li>The Alba Residences, Dorchester Collection, Dubai</li>
              <li>AVA at Palm Jumeirah, Dorchester Collection, Dubai</li>
              <li>ORLA Infinity, Dorchester Collection</li>
              <li>ORLA, Dorchester Collection, Dubai</li>
              <li>VELA, Dorchester Collection, Dubai</li>
              <li>VELA Viento, Dorchester Collection, Dubai</li>
            </ul>
          </div>

          <div className="footer-list">
            <h4 className="footer-heading">Mixed Use</h4>
            <ul>
              <li>The OPUS by OMNIYAT</li>
              <li>The Lana, Dorchester Collection, Dubai</li>
            </ul>
          </div>

          <div className="footer-list">
            <h4 className="footer-heading">Explore</h4>
            <ul>
              <li><a href={`#about`}>Our Story</a></li>
              <li><a href={`#contact`}>Contact Us</a></li>
              <li><a href={`#projects`}>News</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-heading">Stay in the know</h4>
            <form
              className="footer-newsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                // Plug your EmailJS/Web3Forms backend here
                alert("Thanks! We’ll keep you updated.");
              }}
            >
              <label className="sr-only" htmlFor="footer-email">Email Address</label>
              <input id="footer-email" type="email" placeholder="Email Address" required />
              <button type="submit" className="footer-submit">Submit</button>
            </form>
            <p className="newsletter-note">
              By signing up I want to hear about new updates and masterpieces and
              agree with the <a href="#">data protection policy</a> of Aura.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span className="footer-copy">AURA © {year}</span>

          <nav className="footer-legal">
            <a href="#" className="footer-legal-link">Terms of Use</a>
            <a href="#" className="footer-legal-link">Privacy</a>
            <a href="#" className="footer-legal-link">Cookie Policy</a>
          </nav>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram" className="footer-social">
              <Instagram size={16} />
            </a>
            <a href="#" aria-label="LinkedIn" className="footer-social">
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
