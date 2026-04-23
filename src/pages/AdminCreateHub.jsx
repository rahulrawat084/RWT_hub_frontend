import { useState } from "react";
import API from "../api/axios";
import "../styles/Forms.css";

function AdminCreateHub() {
  const [form, setForm] = useState({
    hubName: "",
    state: "",
    city: "",
    area: "",
    size: "",
    price: "",
    description: "",
    image: null
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleImage = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!form.hubName) newErrors.hubName = "Hub name is required";
    if (!form.state) newErrors.state = "State is required";
    if (!form.city) newErrors.city = "City is required";
    if (!form.price || isNaN(form.price)) newErrors.price = "Valid price is required";
    if (!form.description) newErrors.description = "Description is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(form).forEach(key => {
        if (key === 'image' && form[key]) {
          data.append(key, form[key]);
        } else {
          data.append(key, form[key]);
        }
      });

      await API.post("/hubs/add", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Hub Created Successfully");
      setForm({
        hubName: "", state: "", city: "", area: "", size: "", price: "", description: "", image: null
      });
    } catch (err) {
      if (err.response?.data?.errors) {
        const backendErrors = {};
        err.response.data.errors.forEach(e => {
          backendErrors[e.field] = e.message;
        });
        setErrors(backendErrors);
      } else {
        alert(err.response?.data?.message || "Error creating hub");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <div className="form-card animate-fade-in-up">
          <h2 className="form-title">Create New Hub</h2>
          <p className="form-subtitle">Add a premium warehouse facility to the marketplace</p>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label className="form-label">Hub Name</label>
              <input
                type="text"
                name="hubName"
                value={form.hubName}
                placeholder="e.g. RWT Logistics Hub A"
                className={`form-input ${errors.hubName ? 'input-error' : ''}`}
                onChange={handleChange}
              />
              {errors.hubName && <span className="error-message">{errors.hubName}</span>}
            </div>

            <div className="grid-2-cols">
              <div className="form-group">
                <label className="form-label">State</label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  placeholder="State"
                  className={`form-input ${errors.state ? 'input-error' : ''}`}
                  onChange={handleChange}
                />
                {errors.state && <span className="error-message">{errors.state}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">City</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  placeholder="City"
                  className={`form-input ${errors.city ? 'input-error' : ''}`}
                  onChange={handleChange}
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
            </div>

            <div className="grid-2-cols">
              <div className="form-group">
                <label className="form-label">Size (sq ft)</label>
                <input
                  type="text"
                  name="size"
                  value={form.size}
                  placeholder="e.g. 50,000"
                  className="form-input"
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  placeholder="Monthly rent"
                  className={`form-input ${errors.price ? 'input-error' : ''}`}
                  onChange={handleChange}
                />
                {errors.price && <span className="error-message">{errors.price}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={form.description}
                placeholder="Describe the facilities, security, and accessibility..."
                className={`form-input form-textarea ${errors.description ? 'input-error' : ''}`}
                onChange={handleChange}
                rows="4"
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Hub Image</label>
              <input
                type="file"
                className="form-input"
                onChange={handleImage}
                accept="image/*"
              />
            </div>

            <button type="submit" className="btn btn-primary premium-btn full-width" disabled={loading}>
              {loading ? "Creating..." : "Launch Hub"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminCreateHub;