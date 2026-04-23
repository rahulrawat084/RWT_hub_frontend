import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import "../styles/Contact.css";
import "../styles/Forms.css";

function Contact() {
  return (
    <div className="contact-container">
      <section className="contact-hero">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="gradient-text"
          >
            Connect with TransHub
          </motion.h1>
          <p>Our engineers and logistics experts are ready to assist your enterprise.</p>
        </div>
      </section>

      <div className="contact-content">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          className="contact-info"
        >
          <div className="info-card">
            <FiMail className="info-icon" />
            <div className="info-details">
              <h3>Direct Email</h3>
              <p>support@rwt-transhub.com</p>
              <p>business@rwt-transhub.com</p>
            </div>
          </div>

          <div className="info-card">
            <FiPhone className="info-icon" />
            <div className="info-details">
              <h3>24/7 Hotline</h3>
              <p>+91 98765 43210</p>
              <p>1800-TRANS-HUB</p>
            </div>
          </div>

          <div className="info-card">
            <FiMapPin className="info-icon" />
            <div className="info-details">
              <h3>Headquarters</h3>
              <p>Indore, Madhya Pradesh</p>
              <p>India - 452001</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          className="contact-form-section"
        >
          <form className="contact-form">
            <h2>Send a <span className="gradient-text">Message</span></h2>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" placeholder="e.g. John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Enterprise Email</label>
              <input type="email" className="form-input" placeholder="john@company.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Message Inquiry</label>
              <textarea className="form-input form-textarea" placeholder="How can we help your logistics operation?"></textarea>
            </div>
            <button type="submit" className="btn-glow full-width" onClick={(e) => e.preventDefault()}>
              Initialize Transmission <FiSend />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;
