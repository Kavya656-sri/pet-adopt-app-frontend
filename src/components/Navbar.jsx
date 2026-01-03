import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="logo">
          🐾 <span>Pet</span>Adopt
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <NavLink to="/" className="nav-item">
            Home
          </NavLink>
          <NavLink to="/login" className="nav-item">
            Login
          </NavLink>
          <NavLink to="/register" className="nav-item">
            Register
          </NavLink>
          <NavLink to="/add-pet" className="nav-btn">
            Add Pet
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
