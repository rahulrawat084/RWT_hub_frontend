import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/axios";
import { motion } from "framer-motion";
import { FiMapPin, FiMaximize, FiTag, FiShoppingBag, FiArrowLeft } from "react-icons/fi";
import "./HubDetails.css";

function HubDetails() {
  const { id } = useParams();
  const [hub, setHub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHub();
  }, [id]);

  const getHub = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/hubs/${id}`);
      setHub(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container loading-container">
        <div className="loader"></div>
        <p>Initializing Hub Data...</p>
      </div>
    );
  }

  if (!hub) {
    return (
      <div className="container text-center py-20">
        <h2>Hub encryption not found.</h2>
        <Link to="/gallery" className="btn-glow mt-8 inline-flex">Return to Grid</Link>
      </div>
    );
  }

  // Robust Image Fallback
  const hubPlaceholders = Array.from({ length: 30 }, (_, i) => `/hubs/hub${i + 1}.jpg`);
  const fallbackIndex = hub._id ? (parseInt(hub._id.substring(0, 8), 16) % 30) : 0;
  const fallbackUrl = hubPlaceholders[fallbackIndex];
  const imageUrl = hub.image && hub.image.trim() !== "" 
    ? `http://localhost:5678/uploads/${hub.image}` 
    : fallbackUrl;

  const handleImageError = (e) => {
    if (e.target.src !== fallbackUrl) e.target.src = fallbackUrl;
  };

  return (
    <div className="hub-details-page premium-dark">
      <div className="container py-10">
        <Link to="/gallery" className="back-link mb-8 inline-flex items-center gap-2">
          <FiArrowLeft /> Back to Smart Grid
        </Link>

        <div className="hub-details-grid">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="details-image-section"
          >
            <img 
              src={imageUrl} 
              alt={hub.hubName} 
              className="main-hub-image" 
              onError={handleImageError}
            />
            {!hub.isAvailable && <div className="sold-large-badge">ACQUIRED</div>}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="details-info-section"
          >
            <div className="badge-category">Prime Infrastructure</div>
            <h1 className="hub-main-title">{hub.hubName}</h1>
            
            <div className="info-chips-grid">
              <div className="info-chip">
                <FiMapPin className="chip-icon" /> 
                <div className="chip-text">
                  <span>Location</span>
                  <strong>{hub.city}, {hub.state}</strong>
                </div>
              </div>

              <div className="info-chip">
                <FiMaximize className="chip-icon" /> 
                <div className="chip-text">
                  <span>Capacity</span>
                  <strong>{hub.size || "Global Access"}</strong>
                </div>
              </div>

              <div className="info-chip">
                <FiTag className="chip-icon" /> 
                <div className="chip-text">
                  <span>Valuation</span>
                  <strong>₹ {hub.price.toLocaleString()}</strong>
                </div>
              </div>
            </div>

            <div className="description-box">
              <h3>System Description</h3>
              <p>{hub.description || "No encrypted data available for this hub location."}</p>
            </div>

            <div className="action-footer mt-10">
              {hub.isAvailable ? (
                <Link to={`/checkout/${hub._id}`} className="btn-glow-large full-width">
                  Acquire Hub Infrastructure <FiShoppingBag />
                </Link>
              ) : (
                <button className="btn-disabled full-width" disabled>
                  Infrastructure Unavailable
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default HubDetails;
