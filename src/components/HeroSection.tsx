import React from "react";
import { FaFolderOpen, FaHandshake } from "react-icons/fa";
import { motion } from "framer-motion";
import "./HeroSection.css";

const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-content hero-row">
        {/* Left side - Text */}
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="hero-title">Biruktawit Asebelign</h1>
          <h2 className="hero-subtitle">Fullstack Developer | Freelancer</h2>
          <p className="hero-tagline">
            I build modern, scalable, and user-friendly web applications that
            help businesses thrive in the digital age, ensuring every project is
            both functional and visually engaging.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <FaFolderOpen
                style={{ marginRight: "8px", verticalAlign: "middle" }}
              />
              See My Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              <FaHandshake
                style={{ marginRight: "8px", verticalAlign: "middle" }}
              />
              Hire Me
            </a>
          </div>
        </motion.div>

        {/* Right side - Photo */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="hero-photo">
            <img
              src="/biruktie-portfolio/photo_2025-09-16_01-28-20.jpg"
              alt="Biruktawit Asebelign"
              className="hero-img"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
