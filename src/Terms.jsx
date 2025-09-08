import React from "react";
import "./Terms.css";

const Terms = () => {
  return (
    <div className="terms-container">
      <header className="terms-header">
        <h1>Terms &amp; Conditions</h1>
        <p>
          Welcome to <strong>Petro Shop</strong>. These Terms and Conditions outline
          the rules and regulations for the use of our website and services. By
          accessing this website and placing an order, you agree to accept and abide
          by these terms.
        </p>
      </header>

      <main className="terms-content">
        <section className="tcard">
          <h2>1. Company Overview</h2>
          <p>
            Petro Shop is a supplier of a wide range of petrol pump equipment and
            accessories. We aim to provide high-quality products with timely delivery
            across India.
          </p>
        </section>

        <section className="tcard">
          <h2>2. Products and Services</h2>
          <p>We offer a variety of equipment used in the operation of petrol pumps, including:</p>
          <ul>
            <li>Fuel dispenser accessories</li>
            <li>Petrol pump uniforms</li>
            <li>LED lights and signage</li>
            <li>Safety equipment</li>
            <li>General maintenance tools</li>
          </ul>
          <p className="note">We reserve the right to modify or discontinue any product at any time without notice.</p>
        </section>

        <section className="tcard">
          <h2>3. Orders and Payments</h2>
          <ul>
            <li>All orders must be placed through our official website.</li>
            <li>Prices are displayed in INR and may change without prior notice.</li>
            <li>We accept payments via Razorpay and other supported methods.</li>
            <li>Orders are processed only after full payment confirmation.</li>
          </ul>
        </section>

        <section className="tcard">
          <h2>4. Delivery Policy</h2>
          <ul>
            <li>Standard delivery time: <strong>0–7 business days</strong> from order confirmation.</li>
            <li>Delivery time may vary by product availability and destination.</li>
            <li>Tracking details are shared after dispatch.</li>
          </ul>
        </section>

        <section className="tcard">
          <h2>5. Returns and Refunds</h2>
          <ul>
            <li>Accepted only for defective or incorrect items delivered.</li>
            <li>Report issues within <strong>48 hours</strong> of receiving the product.</li>
            <li>Refunds or replacements follow inspection and approval.</li>
            <li>Return shipping is borne by the customer unless the product was damaged/incorrect.</li>
          </ul>
        </section>

        <section className="tcard">
          <h2>6. Warranty and Liability</h2>
          <ul>
            <li>Some products may carry a manufacturer’s warranty; see product pages.</li>
            <li>Petro Shop is not responsible for misuse or improper installation.</li>
            <li>We are not liable for damages beyond the product’s purchase value.</li>
          </ul>
        </section>

        <section className="tcard">
          <h2>7. Privacy Policy</h2>
          <p>
            Customer information collected during ordering is kept secure and confidential.
            We do not share or sell customer data to third parties without consent.
          </p>
        </section>

        <section className="tcard">
          <h2>8. Intellectual Property</h2>
          <p>
            All content on this website, including product images, descriptions, logos,
            and designs, is the property of Petro Shop and may not be reproduced without permission.
          </p>
        </section>

        <section className="tcard">
          <h2>9. Governing Law</h2>
          <p>
            These Terms and Conditions are governed by the laws of India. Any disputes will be
            subject to the jurisdiction of courts located in <em>[Your City/State]</em>.
          </p>
        </section>

        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑ Back to Top
        </button>
      </main>
    </div>
  );
};

export default Terms;
