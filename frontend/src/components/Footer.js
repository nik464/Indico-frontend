import "./Footer.css";
import { Link } from "react-router-dom";

import nielitLogo from "../assets/workshops/logos/nielitlogonew.png";
import chip from "../assets/workshops/logos/chip.jpg";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="contact-us" className="footer">

      {/* TOP FOOTER */}
      <div className="footer-top container">

        {/* LEFT */}
        <div className="footer-col footer-brand">
          <img src={nielitLogo} alt="NIELIT" className="footer-logo" />

          <p className="footer-text">
            National Institute of Electronics & Information Technology (NIELIT).
          </p>

          <div className="social-icons">
            <a
              href="https://www.facebook.com/NIELITIndia"
              target="_blank"
              rel="noreferrer"
              aria-label="NIELIT Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.linkedin.com/in/nielitindia/"
              target="_blank"
              rel="noreferrer"
              aria-label="NIELIT LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.instagram.com/nielitindia/"
              target="_blank"
              rel="noreferrer"
              aria-label="NIELIT Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* EXPLORE */}
        <div className="footer-col">
          <h4>Explore</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <a href="#contact-us">Contact Us</a>
            </li>

            <li>
              <Link to="/workshops">Workshop</Link>
            </li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div className="footer-col">
          <h4>Contact Info</h4>
          <p>📍 Block-3, Block A, East Kidwai Nagar, New Delhi, Delhi 110023</p>
          <p>📞 +011-44446777</p>
          <p>✉ contact@nielit.gov.in</p>
        </div>

        {/* GALLERY */}
        <div className="footer-col">
          <h4>Gallery</h4>
          <div className="footer-gallery">
            <div>
              <img src={chip} alt="Chip Design" />
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        © 2025 NIELIT Digital University · Chip Design
      </div>

    </footer>
  );
}
