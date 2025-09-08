import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      {/* Header */}
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Reach out to us anytime!</p>
      </div>

      {/* Contact Info & Image */}
      <div className="contact-content">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Email:</strong> support@petroshop.com</p>
          <p><strong>Address:</strong> Petro Shop HQ, Ring Road, Indore, MP, India</p>
        </div>

        <div className="contact-image">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf"
            alt="Our Office"
          />
        </div>
      </div>

      {/* Google Map */}
      <div className="contact-map">
  <h2>Find Us on Map</h2>
  <iframe
    title="Muskan Dance Academy Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.3739446192612!2d75.83018957512866!3d22.639842279443876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fb0184349007%3A0x804e73cfe7287fd8!2sMUSKAN%20DANCE%20ACADEMY!5e0!3m2!1sen!2sin!4v1755861636174!5m2!1sen!2sin"
    width="100%"
    height="350"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
    </div>
  );
};

export default Contact;
