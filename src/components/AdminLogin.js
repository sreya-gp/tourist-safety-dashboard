import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin({ adminLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (adminLogin({ username, password })) {
      navigate("/admin-dashboard");
    } else {
      setError("Invalid username or password");
    }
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
      <h2>Admin Login</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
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
        Log In
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
