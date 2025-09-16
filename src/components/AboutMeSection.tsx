import React from "react";
import { motion } from "framer-motion";
import "./AboutMeSection.css";

const AboutMeSection: React.FC = () => {
  return (
    <motion.section
      className="about-me"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="about-content">
        {/* Photo with slight animation */}
        <motion.div
          className="about-photo"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <img src="/photo_2025-09-16_01-28-20.jpg" alt="Biruktawit" />
        </motion.div>

        {/* Text with staggered animation */}
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h2>About Me</h2>
          <p>
            I’m a passionate fullstack developer dedicated to helping businesses
            thrive online. As a software engineering student at AAU with a CGPA
            of 3.98, I combine academic excellence with hands-on experience.
          </p>
          <p>
            My expertise in <span className="about-highlight">React</span>,
            along with certifications from{" "}
            <span className="about-highlight">FreeCodeCamp</span> and{" "}
            <span className="about-highlight">Udacity</span>, enables me to
            deliver elegant, scalable solutions. I’m driven by a vision to make
            the world more modern, one project at a time.
          </p>
          <p>
            Whether you’re a startup needing a fast MVP or a business looking to
            elevate your online presence, I deliver high-quality solutions
            tailored to your goals.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AboutMeSection;
