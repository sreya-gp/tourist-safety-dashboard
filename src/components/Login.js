import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Dummy auth logic
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("authToken", "dummy-token-admin");
      localStorage.setItem("userRole", "admin");
      navigate("/admin");
    } else if (username === "police" && password === "police123") {
      localStorage.setItem("authToken", "dummy-token-police");
      localStorage.setItem("userRole", "police");
      navigate("/police");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={{ maxWidth: 320, margin: "auto", padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button
          type="submit"
          style={{ padding: 10, width: "100%", fontWeight: "bold" }}
        >
          Login
        </button>
      </form>
    </div>
  );
}
