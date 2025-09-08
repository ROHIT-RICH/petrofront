import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-us-container">
      <div className="about-us-header">
        <h1>About Petro Shop</h1>
        <p>Reliable solutions for your petrol pump business</p>
      </div>

      <div className="about-us-content">
        <div className="about-us-section">
          <h2>Our Mission</h2>
          <p>
            At Petro Shop, our mission is to provide high-quality products and services for fuel stations,
            ensuring safety, efficiency, and customer satisfaction.
          </p>
        </div>

        <div className="about-us-section">
          <h2>Our Vision</h2>
          <p>
            To be the leading one-stop shop for petroleum retail setups, delivering innovative solutions
            and exceptional support to our clients.
          </p>
        </div>

        <div className="about-us-section">
          <h2>Our Services</h2>
          <ul>
            <li>Fuel Dispensers & Nozzles</li>
            <li>Safety Equipment & Uniforms</li>
            <li>Digital Air Machines</li>
            <li>Water Coolers & Accessories</li>
            <li>Fire Safety & Testing Equipment</li>
          </ul>
        </div>

        <div className="about-us-section">
          <h2>Contact Us</h2>
          <p>
            528-B Pragati Avenue, Silicon City, Rau, Indore<br />
            Email: standardpetro.in@gmail.com<br />
            Phone: +91-7389654447
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
