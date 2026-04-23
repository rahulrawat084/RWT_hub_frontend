import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiSmartphone, FiLock, FiChevronRight } from "react-icons/fi";
import "../styles/Forms.css";

function UserLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/auth/user/login", form);
      localStorage.setItem("userToken", res.data.token);
      alert("Login Successful");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="form-card"
        >
          <h2 className="form-title">Welcome <span className="gradient-text">Back</span></h2>
          <p className="form-subtitle">Enter your credentials to access your TransHub portal</p>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label className="form-label">Name</label>
              <div className="input-with-icon">
                <FiUser className="input-icon" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="form-input"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Registered Mobile</label>
              <div className="input-with-icon">
                <FiSmartphone className="input-icon" />
                <input
                  type="text"
                  name="mobile"
                  placeholder="Mobile Number"
                  className="form-input"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <FiLock className="input-icon" />
                <input
                  type="password"
                  name="password"
                  placeholder="Secret Pin"
                  className="form-input"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-glow full-width" disabled={loading}>
              {loading ? "Authenticating..." : "Initialize Dashboard"} <FiChevronRight />
            </button>
          </form>

          <div className="form-footer">
            New to TransHub? <Link to="/register">Create Enterprise Account</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default UserLogin;