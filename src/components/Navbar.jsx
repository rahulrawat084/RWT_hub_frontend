import { Link, useLocation } from "react-router-dom";
import { 
  FiHome, 
  FiGrid, 
  FiUser, 
  FiUserCheck, 
  FiInfo, 
  FiMail, 
  FiZap 
} from "react-icons/fi";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="navbar premium-nav premium-blur">
      <div className="container nav-content">
        <Link to="/" className="logo-link">
          <div className="logo-wrapper">
            <FiZap className="logo-icon icon-glow" />
            <span className="logo-text">RWT <span className="gradient-text">TransHub</span></span>
          </div>
        </Link>
        
        <div className="nav-links-wrapper">
          <ul className="nav-links">
            <li>
              <Link to="/" className={`nav-item ${isActive("/")}`}>
                <FiHome className="nav-icon" /> <span>Home</span>
              </Link>
            </li>
            <li>
              <Link to="/gallery" className={`nav-item ${isActive("/gallery")}`}>
                <FiGrid className="nav-icon" /> <span>Smart Hubs</span>
              </Link>
            </li>
            <li className="nav-divider"></li>
            <li>
              <Link to="/customer" className={`nav-item ${isActive("/customer")}`}>
                <FiUser className="nav-icon" /> <span>Customer</span>
              </Link>
            </li>
            <li>
              <Link to="/admin" className={`nav-item ${isActive("/admin")}`}>
                <FiUserCheck className="nav-icon" /> <span>Admin</span>
              </Link>
            </li>
            <li className="nav-divider"></li>
            <li>
              <Link to="/about" className={`nav-item ${isActive("/about")}`}>
                <FiInfo className="nav-icon" /> <span>About</span>
              </Link>
            </li>
            <li>
              <Link to="/contact" className={`nav-item ${isActive("/contact")}`} id="contact-nav">
                <FiMail className="nav-icon" /> <span>Contact</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;