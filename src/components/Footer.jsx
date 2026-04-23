import { Link } from "react-router-dom";
import { FiZap, FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="footer premium-dark border-t border-glass-border pt-20">
      <div className="container">
        <div className="footer-content grid-4-cols">
          {/* Company Info */}
          <div className="footer-brand-section">
            <h2 className="logo-text mb-6">
               RWT <span className="gradient-text">TransHub</span>
            </h2>
            <p className="text-dim text-sm leading-relaxed">
              India's first cloud-integrated logistics marketplace. 
              We are digitalizing the nation's warehouse infrastructure 
              with enterprise-grade security and AI-powered insights.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-section">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Ecosystem</h3>
            <ul className="footer-links-list">
              <li><Link to="/" className="text-dim hover:text-primary transition-smooth">Home Page</Link></li>
              <li><Link to="/about" className="text-dim hover:text-primary transition-smooth">Our Technology</Link></li>
              <li><Link to="/gallery" className="text-dim hover:text-primary transition-smooth">Smart Hub Grid</Link></li>
              <li><Link to="/contact" className="text-dim hover:text-primary transition-smooth">Connect</Link></li>
            </ul>
          </div>

          {/* Social & Community */}
          <div className="footer-social-section">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Network</h3>
            <div className="social-icons-flex">
              <a href="#" className="social-icon-btn"><FiFacebook /></a>
              <a href="#" className="social-icon-btn"><FiTwitter /></a>
              <a href="#" className="social-icon-btn"><FiInstagram /></a>
              <a href="#" className="social-icon-btn"><FiLinkedin /></a>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="footer-contact-section">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Terminal</h3>
            <div className="contact-terminal-list">
              <p className="flex items-center gap-3 text-dim text-sm mb-3">
                <FiMail className="text-primary" /> support@rwt-transhub.com
              </p>
              <p className="flex items-center gap-3 text-dim text-sm mb-3">
                <FiPhone className="text-primary" /> +91 93026 70289
              </p>
              <p className="flex items-center gap-3 text-dim text-sm">
                <FiMapPin className="text-primary" /> Indore, Madhya Pradesh
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom mt-20 py-8 border-t border-glass-border text-center">
          <p className="text-dim text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} RWT TRANSHUB OPERATING SYSTEM. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;