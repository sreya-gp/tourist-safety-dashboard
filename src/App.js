import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import PoliceSignIn from "./components/PoliceSignIn";
import PoliceLogin from "./components/PoliceLogin";
import AdminLogin from "./components/AdminLogin";
import PoliceDashboard from "./components/PoliceDashboard";
import AdminDashboard from "./components/AdminDashboard"; // newly added

import "./App.css";

export default function App() {
  const [policeUsers, setPoliceUsers] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const registerPolice = (user) => setPoliceUsers([...policeUsers, user]);

  const policeLogin = ({ email, password }) => {
    const user = policeUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      setLoggedInUser(user);
      return true;
    }
    return false;
  };

  const adminLogin = ({ username, password }) => {
    if (username === "admin" && password === "admin123") {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setLoggedInUser(null);
    setIsAdminLoggedIn(false);
  };

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        {loggedInUser && (
          <button className="button-primary" onClick={logout}>
            Logout (Police)
          </button>
        )}
        {isAdminLoggedIn && (
          <button className="button-primary" onClick={logout}>
            Logout (Admin)
          </button>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/police-signin"
          element={<PoliceSignIn registerPolice={registerPolice} />}
        />
        <Route
          path="/police-login"
          element={
            loggedInUser ? (
              <Navigate to="/police-dashboard" />
            ) : (
              <PoliceLogin policeLogin={policeLogin} />
            )
          }
        />
        <Route
          path="/admin-login"
          element={
            isAdminLoggedIn ? (
              <Navigate to="/admin-dashboard" />
            ) : (
              <AdminLogin adminLogin={adminLogin} />
            )
          }
        />
        <Route
          path="/police-dashboard"
          element={
            loggedInUser ? (
              <PoliceDashboard user={loggedInUser} />
            ) : (
              <Navigate to="/police-login" />
            )
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            isAdminLoggedIn ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/admin-login" />
            )
          }
        />
        <Route path="*" element={<h2>Page not found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}
