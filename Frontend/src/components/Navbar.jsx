
import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">

      {/* Logo */}
      <div
        className="logo"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        Learn Map
      </div>

      {/* Login */}
      <button
        className="login-btn"
        onClick={() => navigate("/login")}
      >
        Login
      </button>

      {/* Navigation Links */}
      <div className="nav-links">

        <button
          className="nav-link-btn"
          onClick={() => navigate("/")}
        >
          Home
        </button>

        <button
          className="nav-link-btn"
          onClick={() => navigate("/subjects")}
        >
          Subjects
        </button>

        <button
          className="nav-link-btn"
          onClick={() => navigate("/about")}
        >
          About
        </button>

        <button
          className="dashboard-nav-btn"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

      </div>

    </nav>
  );
}

export default Navbar;

