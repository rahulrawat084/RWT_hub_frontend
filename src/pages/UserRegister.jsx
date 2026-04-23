import { useState } from "react";
import API from "../api/axios";
import "../styles/Forms.css";

function UserRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    image: null
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  const handleImage = (e) => {
    setForm({
      ...form,
      image: e.target.files[0]
    });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!form.name || form.name.length < 3) newErrors.name = "Name must be at least 3 characters";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email address";
    if (!form.mobile || form.mobile.length < 10) newErrors.mobile = "Invalid mobile number";
    if (!form.password || form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("email", form.email);
      data.append("mobile", form.mobile);
      data.append("password", form.password);
      if (form.image) data.append("image", form.image);

      const res = await API.post("/auth/user/userRegister", data, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      alert(res.data.message);
      // Reset form on success
      setForm({ name: "", email: "", mobile: "", password: "", image: null });
    } catch (err) {
      if (err.response?.data?.errors) {
        const backendErrors = {};
        err.response.data.errors.forEach(e => {
          backendErrors[e.field] = e.message;
        });
        setErrors(backendErrors);
      } else {
        alert(err.response?.data?.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <div className="form-card animate-fade-in-up">
          <h2 className="form-title">Create Account</h2>
          <p className="form-subtitle">Register to access premium hub services</p>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                placeholder="Enter your name"
                className={`form-input ${errors.name ? 'input-error' : ''}`}
                onChange={handleChange}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                placeholder="Enter your email"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                onChange={handleChange}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="mobile" className="form-label">Mobile Number</label>
              <input
                type="text"
                id="mobile"
                name="mobile"
                value={form.mobile}
                placeholder="Enter your mobile number"
                className={`form-input ${errors.mobile ? 'input-error' : ''}`}
                onChange={handleChange}
              />
              {errors.mobile && <span className="error-message">{errors.mobile}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={form.password}
                placeholder="Enter password (min 6 characters)"
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                onChange={handleChange}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="image" className="form-label">Profile Picture (Optional)</label>
              <div className="file-input-wrapper">
                <input
                  type="file"
                  id="image"
                  className="form-input"
                  onChange={handleImage}
                  accept="image/*"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary premium-btn full-width" disabled={loading}>
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>
          
          <p className="form-footer">
            Already have an account? <a href="/login">Login here</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserRegister;