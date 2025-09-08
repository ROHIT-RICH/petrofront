import React from "react";
import "./Policy.css";

const Policy = () => {
  return (
    <div className="policy-container">
      <header className="policy-header">
        <h1>Privacy Policy</h1>
        <p>
          At <strong>Petro Shop</strong>, we are committed to protecting your privacy. 
          This Privacy Policy explains how we collect, use, share, and safeguard your 
          personal information when you visit our website and use our services.
        </p>
        <p>
          By accessing or using our website, you agree to the terms of this Privacy Policy.
        </p>
      </header>

      <main className="policy-content">
        <section>
          <h2>1. Information We Collect</h2>
          <h3>a. Personal Information</h3>
          <ul>
            <li>Name</li>
            <li>Contact number</li>
            <li>Email address</li>
            <li>Billing and shipping address</li>
            <li>Payment details (processed securely via Razorpay)</li>
          </ul>

          <h3>b. Technical Information</h3>
          <ul>
            <li>IP address</li>
            <li>Browser type</li>
            <li>Device information</li>
            <li>Cookies and usage data</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>To process and fulfill your orders</li>
            <li>To communicate with you about orders & support</li>
            <li>To improve our website and services</li>
            <li>To send promotional offers (only if you opt in)</li>
            <li>To comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2>3. Payment Security</h2>
          <p>
            We use <strong>Razorpay</strong>, a secure payment gateway, to process 
            all transactions. Your payment details are encrypted and never stored 
            on our servers.
          </p>
        </section>

        <section>
          <h2>4. Sharing Your Information</h2>
          <p>We do not sell or share your data for marketing. We may share only with:</p>
          <ul>
            <li>Delivery partners (for shipping)</li>
            <li>Payment processors (for transactions)</li>
            <li>Legal authorities (if required by law)</li>
          </ul>
        </section>

        <section>
          <h2>5. Cookies</h2>
          <p>We use cookies to:</p>
          <ul>
            <li>Understand browsing behavior</li>
            <li>Maintain user sessions</li>
            <li>Enhance your shopping experience</li>
          </ul>
          <p>You can disable cookies via browser settings, but some features may not work.</p>
        </section>

        <section>
          <h2>6. Data Protection</h2>
          <p>
            We implement strict security measures to safeguard your personal 
            data against unauthorized access, loss, or misuse.
          </p>
        </section>

        <section>
          <h2>7. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Request correction or deletion</li>
            <li>Withdraw consent for marketing emails</li>
          </ul>
          <p>For requests, contact us at <a href="mailto:md@digitalflyhigh.in">md@digitalflyhigh.in</a>.</p>
        </section>

        <section>
          <h2>8. Third-Party Links</h2>
          <p>
            Our site may link to third-party websites. We are not responsible 
            for their privacy practices. Please review their policies before sharing data.
          </p>
        </section>

        <section>
          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. Updates will be posted 
            here with a new effective date.
          </p>
        </section>
      </main>
    </div>
  );
};

export default Policy;
