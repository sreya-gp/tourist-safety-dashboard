import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserPlus, FaSignInAlt, FaUserShield } from "react-icons/fa";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <h1>
        <FaUserShield style={{ marginRight: 8, verticalAlign: "middle" }} />
        Welcome to Tourist Safety System
      </h1>
      <div className="button-group">
        <button
          onClick={() => navigate("/police-signin")}
          className="button-primary"
        >
          <FaUserPlus />
          Police Sign In
        </button>
        <button
          onClick={() => navigate("/police-login")}
          className="button-primary"
        >
          <FaSignInAlt />
          Police Login
        </button>
        <button onClick={() => navigate("/admin-login")} className="button-primary">
          <FaUserShield />
          Admin Login
        </button>
      </div>
    </div>
  );
}
