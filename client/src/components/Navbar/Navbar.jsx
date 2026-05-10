import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav>
      <h1>FitTracker</h1>
      <div className="nav-links">
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/workout")}>Workout</button>
        <button onClick={() => navigate("/weight")}>Weight</button>
      </div>
    </nav>
  );
}

export default Navbar;
