import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FiTruck, 
  FiShield, 
  FiGlobe, 
  FiBarChart2, 
  FiMapPin, 
  FiArrowRight,
  FiZap,
  FiBox,
  FiUsers
} from "react-icons/fi";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/Home.css";

function Home() {
  const carouselImages = [
    "/hubs/hub1.jpg",
    "/hubs/hub22.jpg",
    "/hubs/hub5.jpg",
    "/hubs/hub11.jpg",
    "/hubs/hub30.jpg",
  ];

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    arrows: false,
    pauseOnHover: false
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="home-container premium-dark">
      {/* Immersive Hero Section */}
      <section className="hero-fullscreen">
        <div className="hero-bg-carousel">
          <Slider {...sliderSettings}>
            {carouselImages.map((img, index) => (
              <div key={index} className="hero-slide">
                <div 
                  className="slide-image-full" 
                  style={{ backgroundImage: `url(${img})` }}
                />
              </div>
            ))}
          </Slider>
          <div className="hero-vignette" />
        </div>

        <div className="hero-overlay-content">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hero-badge"
          >
            <FiZap size={14} className="icon-pulse" /> NEXT GEN LOGISTICS
          </motion.div>
          
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hero-main-title"
          >
            RWT <span className="gradient-text">TRANSHUB</span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="hero-description"
          >
            India's most sophisticated cloud-based logistics ecosystem. 
            Connecting prime warehouse hubs with enterprise-grade security.
          </motion.p>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="hero-action-group"
          >
            <Link to="/gallery" className="btn-glow">
              Explore Active Hubs <FiArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn-glass-alt">
              Our Modern Tech
            </Link>
          </motion.div>
        </div>

        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel" />
          </div>
        </div>
      </section>

      {/* Feature Grid - Floating Cards */}
      <section className="tech-features">
        <div className="container">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="features-grid-modern"
          >
            <motion.div variants={itemVariants} className="feature-card-glass">
              <div className="f-icon-box cyan"><FiShield /></div>
              <h3>Secure Vaulting</h3>
              <p>24/7 AI-monitored security protocols for every hub location.</p>
            </motion.div>

            <motion.div variants={itemVariants} className="feature-card-glass">
              <div className="f-icon-box indigo"><FiGlobe /></div>
              <h3>Nationwide Grid</h3>
              <p>Strategic points of presence across 28+ Indian states.</p>
            </motion.div>

            <motion.div variants={itemVariants} className="feature-card-glass">
              <div className="f-icon-box rose"><FiBarChart2 /></div>
              <h3>AI Analytics</h3>
              <p>Predictive inventory management and supply chain insights.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Portal Selection - Bolder UI */}
      <section className="portal-selection">
        <div className="container">
          <div className="portal-wrapper">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="portal-card-premium vendor"
            >
              <div className="portal-content">
                <FiBox size={48} className="portal-icon" />
                <h2>Vendor Hub</h2>
                <p>Digitalize your warehouse inventory and tap into our massive enterprise network.</p>
                <Link to="/admin/register" className="portal-link">Register Hub <FiArrowRight size={16} /></Link>
              </div>
              <div className="portal-glow" />
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="portal-card-premium customer"
            >
              <div className="portal-content">
                <FiUsers size={48} className="portal-icon" />
                <h2>Enterprise Portal</h2>
                <p>Find, compare, and instantly book high-capacity logistics infrastructure.</p>
                <Link to="/register" className="portal-link">Client Onboarding <FiArrowRight size={16} /></Link>
              </div>
              <div className="portal-glow" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modern Stats Banner */}
      <section className="modern-stats">
        <div className="container stats-flex">
          <div className="stat-v2">
            <span className="stat-val">300+</span>
            <span className="stat-tag">Active Hubs</span>
          </div>
          <div className="stat-v2">
            <span className="stat-val">12M+</span>
            <span className="stat-tag">SQ FT Managed</span>
          </div>
          <div className="stat-v2">
            <span className="stat-val">99.9</span>
            <span className="stat-tag">SLA Success</span>
          </div>
          <div className="stat-v2">
            <span className="stat-val">24/7</span>
            <span className="stat-tag">Cloud Monitoring</span>
          </div>
        </div>
      </section>

      {/* Dynamic CTA */}
      <section className="cta-modern">
        <div className="cta-blur-bg" />
        <div className="container cta-flex">
          <div className="cta-left">
            <h2>Ready for the <span className="gradient-text">Future</span>?</h2>
            <p>Implement India's first end-to-end logistics operating system today.</p>
          </div>
          <div className="cta-right">
            <Link to="/contact" className="btn-glow-large">Request Demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;