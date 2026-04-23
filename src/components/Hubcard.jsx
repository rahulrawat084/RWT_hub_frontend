import { Link } from "react-router-dom";
import "./Hubcard.css";

function HubCard({ hub }) {
  // Array of 30 premium hub images from public/hubs
  const hubPlaceholders = Array.from({ length: 30 }, (_, i) => `/hubs/hub${i + 1}.jpg`);
  
  // Deterministic fallback based on hub ID so it doesn't change on every render
  const fallbackIndex = hub._id ? (parseInt(hub._id.substring(0, 8), 16) % 30) : 0;
  const fallbackUrl = hubPlaceholders[fallbackIndex];

  const imageUrl = hub.image && hub.image.trim() !== "" 
    ? `http://localhost:5678/uploads/${hub.image}` 
    : fallbackUrl;

  const handleImageError = (e) => {
    // If the backend image fails to load, switch to a placeholder
    if (e.target.src !== fallbackUrl) {
      e.target.src = fallbackUrl;
    }
  };

  return (
    <div className="premium-hub-card animate-fade-in-up">
      <div className="card-image-wrapper">
        <img 
          src={imageUrl} 
          alt={hub.hubName} 
          className="card-image" 
          onError={handleImageError}
        />
        {!hub.isAvailable && <div className="sold-overlay"><span>SOLD OUT</span></div>}
        <div className="price-tag">₹ {hub.price.toLocaleString()}</div>
      </div>
      
      <div className="card-body">
        <div className="card-location">
          <span className="location-pin">📍</span> {hub.city}, {hub.state}
        </div>
        <h3 className="card-title">{hub.hubName}</h3>
        <p className="card-desc">
          {hub.description ? hub.description.substring(0, 80) : "No description available for this premium tech hub."}...
        </p>
        
        <div className="card-footer">
          <div className="hub-size">
            <span className="size-icon">📏</span> {hub.size || "Unknown Size"}
          </div>
          
          {hub.isAvailable ? (
            <Link to={`/hub/${hub._id}`} className="view-btn">
              Explore →
            </Link>
          ) : (
            <button className="sold-btn" disabled>
              Launch Sold
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default HubCard;