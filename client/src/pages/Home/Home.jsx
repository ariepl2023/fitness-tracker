import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-hero">
        <h1 className="home-title">
          <span>Train.</span>
          <span>Track.</span>
          <span>Improve.</span>
        </h1>
        <p className="home-subtitle">
          Your personal fitness journey starts here.
        </p>
        <div className="home-buttons">
          <button
            className="home-btn-primary"
            onClick={() => navigate("/login")}
          >
            Get Started
          </button>
          <button
            className="home-btn-secondary"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
