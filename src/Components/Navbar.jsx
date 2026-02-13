import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const menuItems = ["Home", "About", "Blog", "Contact"];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/home" className="navbar-logo">
          🍽️ RecipeApp
        </Link>
        <ul className="navbar-menu">
          {menuItems.map((item) => (
            <li key={item}>
              <Link to={`/${item.toLowerCase()}`} className="navbar-link">
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
