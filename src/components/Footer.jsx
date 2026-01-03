import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-section">
          <h2 className="footer-logo">🐾 PetAdopt</h2>
          <p>
            Connecting loving families with pets who need a forever home.
            Every pet deserves love.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/pets">Available Pets</Link></li>
            <li><Link to="/adoption">Adoption Process</Link></li>
          </ul>
        </div>

        {/* Pet Categories */}
        <div className="footer-section">
          <h3>Find Pets</h3>
          <ul>
            <li>Dogs</li>
            <li>Cats</li>
            <li>Puppies</li>
            <li>Kittens</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📧 hello@petadopt.com</p>
          <p>📞 (555) 123-4567</p>
          <p>📍 123 Pet Street, City</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 PetAdopt. All rights reserved.</p>
        <p>Made with ❤️ for pets everywhere</p>
      </div>
    </footer>
  );
};

export default Footer;
