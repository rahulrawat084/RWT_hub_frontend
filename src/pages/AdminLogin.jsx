import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiShield, FiArrowRight } from "react-icons/fi";
import "../styles/Forms.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("adminToken", res.data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      alert("Invalid Admin Credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="form-card"
        >
          <div className="text-center mb-8">
            <FiShield size={48} color="#0ea5e9" className="mx-auto mb-4" />
            <h2 className="form-title">Security <span className="gradient-text">Checkpoint</span></h2>
            <p className="form-subtitle">Authorized personnel only</p>
          </div>

          <form onSubmit={handleLogin} className="form">
            <div className="form-group">
              <label className="form-label">System Admin Email</label>
              <div className="input-with-icon">
                <FiMail className="input-icon" />
                <input
                  type="email"
                  placeholder="admin@rwt-transhub.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Security Key</label>
              <div className="input-with-icon">
                <FiLock className="input-icon" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-glow full-width" disabled={loading}>
              {loading ? "Decrypting..." : "Access Mainframe"} <FiArrowRight />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default AdminLogin;