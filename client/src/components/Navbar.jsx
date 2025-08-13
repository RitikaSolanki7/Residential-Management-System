import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css"; // Make sure to link the CSS file

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="nav-wrapper">
        <Link to="/" className="brand-logo">Societyy</Link>
        <ul className="nav-links">
          <li><Link to="signin" className="nav-item">Login</Link></li>
          <li><Link to="signup" className="nav-item">Signup</Link></li>
          <li><Link to="profile" className="nav-item">Profile</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
