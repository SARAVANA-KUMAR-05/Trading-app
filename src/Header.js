import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  useEffect(() => {
    localStorage.removeItem("userName");
  }, []);

  const userName = localStorage.getItem("userName");
  const [activeLink, setActiveLink] = useState("/");

  const handleLinkClick = (link) => {
    setActiveLink(link);
  };

  return (
    <header>
      {/* Left: Logo */}
      <div className="header-left">
        <h1 className="logo">Trading App</h1>
      </div>

      {/* Center: Nav links */}
      <nav className="header-nav">
        <ul>
          <li>
            <Link
              to="/"
              className={activeLink === "/" ? "active" : ""}
              onClick={() => handleLinkClick("/")}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/live-charts"
              className={activeLink === "/live-charts" ? "active" : ""}
              onClick={() => handleLinkClick("/live-charts")}
            >
              Live Charts
            </Link>
          </li>
          <li>
            <Link
              to="/portfolio"
              className={activeLink === "/portfolio" ? "active" : ""}
              onClick={() => handleLinkClick("/portfolio")}
            >
              Portfolio
            </Link>
          </li>
          <li>
            <Link
              to="/news"
              className={activeLink === "/news" ? "active" : ""}
              onClick={() => handleLinkClick("/news")}
            >
              News
            </Link>
          </li>
        </ul>
      </nav>

      {/* Right: Login/Profile */}
      <div className="header-right">
        <Link
          to="/login"
          className={activeLink === "/login" ? "active login-btn" : "login-btn"}
          onClick={() => handleLinkClick("/login")}
        >
          {userName ? userName : "Login"}
        </Link>
      </div>
    </header>
  );
}

export default Header;
