import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiTarget, FiZap, FiAward, FiShield, FiCpu, FiGlobe, FiBarChart, FiPackage } from "react-icons/fi";
import "../styles/About.css";

function About() {
  const slides = [
    { title: "Browse Hubs", link: "/gallery" },
    { title: "User Login", link: "/login" },
    { title: "Register", link: "/register" },
    { title: "Admin Panel", link: "/admin" }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-content"
        >
          <h1 className="hero-title">Inside <span className="gradient-text">TransHub</span></h1>
          <p className="hero-subtitle">
            RWT TransHub is India's premier logistics operating system, 
            designed to digitalize the nation's warehouse infrastructure.
          </p>
        </motion.div>
      </section>

      {/* Content Grid */}
      <section className="content-section">
        <div className="container">
          <div className="content-grid">
            <div className="content-card">
              <div className="card-icon"><FiTarget color="#0ea5e9" /></div>
              <h3>Our Mission</h3>
              <p>To digitalize every square foot of Indian warehouse space, creating a frictionless global supply chain network.</p>
            </div>

            <div className="content-card">
              <div className="card-icon"><FiZap color="#6366f1" /></div>
              <h3>Our Vision</h3>
              <p>Leading the transition towards autonomous, data-driven logistics infrastructure across the subcontinent.</p>
            </div>

            <div className="content-card">
              <div className="card-icon"><FiAward color="#f43f5e" /></div>
              <h3>Our Values</h3>
              <p>Unyielding commitment to data security, operational excellence, and technological transparency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Core Operating System</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><FiGlobe /></div>
              <h3>Grid Marketplace</h3>
              <p>Real-time availability of verified logistics hubs across major Indian trade corridors.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><FiShield /></div>
              <h3>Secure Vaulting</h3>
              <p>Enterprise-grade security and encrypted payment protocols for every transaction.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><FiCpu /></div>
              <h3>Admin OS</h3>
              <p>Centralized command center for hub monitoring, user verification, and order flow.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><FiPackage /></div>
              <h3>Client Portal</h3>
              <p>Sophisticated interfaces for vendors and enterprise clients to manage assets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-premium">
        <div className="container text-center">
          <h2>Ready to enter the ecosystem?</h2>
          <p className="mb-8">Join the network that's powering the future of Indian logistics.</p>
          <Link to={slides[index].link} className="btn-glow inline-flex">
            {slides[index].title}
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;