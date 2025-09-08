import React from 'react';
import { Link } from 'react-router-dom';
import './EnhancedFooter.css';

const EnhancedFooter = () => {
  return (
    <footer className="enhanced-footer">
      <div className="footer-container">

        {/* Brand Section (only big icon) */}
        <div className="footer-column brand">
          <h2 className="brand-icon">⛽</h2>
        </div>

        {/* About Petroshop */}
        <div className="footer-column">
          <h3>About Petroshop</h3>
          <p>
            PetroShop provides top-quality equipment and services for 
            petrol pumps across India — trusted by fuel retailers nationwide.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>528-B Pragati Avenue,<br />Silicon City, Rau, Indore</p>
          <p>Email: standardpetro.in@gmail.com</p>
          <p>Phone: <a href="tel:+917389654447">+91-7389654447</a></p>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="footer-bottom">
        <p>© 2025 Petro Shop. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default EnhancedFooter;
