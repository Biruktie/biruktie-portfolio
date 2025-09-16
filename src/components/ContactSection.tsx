import React from "react";
import "./ContactSection.css";

const ContactSection: React.FC = () => {
  return (
    <section className="contact" id="contact">
      <h2 className="contact-title">Contact Me</h2>
      <div className="contact-info">
        <p>
          Email:{" "}
          <a
            href="mailto:biruktieasebelign@gmail.com"
            className="contact-link"
            target="_blank"
          >
            biruktieasebelign@gmail.com
          </a>
        </p>
        <p>
          Phone:{" "}
          <a href="tel:+251940399393" className="contact-link">
            +251 940399393
          </a>
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
