import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PoliceSignIn({ registerPolice }) {
  const [formData, setFormData] = useState({
    name: "",
    badgeNumber: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    registerPolice(formData);
    alert("Registration successful! Please login.");
    navigate("/police-login");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: 400,
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <h2>Police Sign In (Register)</h2>
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        name="badgeNumber"
        placeholder="Badge Number"
        value={formData.badgeNumber}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <button
        type="submit"
        style={{
          padding: 10,
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: 6,
        }}
      >
        Register
      </button>
    </form>
  );
}
