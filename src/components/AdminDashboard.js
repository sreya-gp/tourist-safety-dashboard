import React from "react";
import IncidentManagement from "./IncidentManagement";
import UserManagement from "./UserManagement";

export default function AdminDashboard() {
  const kpis = [
    { label: "Active Incidents", value: 12 },
    { label: "Avg. Response Time", value: "15 mins" },
    { label: "SOS Alerts", value: 3 },
    { label: "Tourists in Risk Zones", value: 7 },
  ];

  return (
    <div style={{ padding: 20, fontFamily: "'Poppins', sans-serif" }}>
      <h1>Admin Dashboard</h1>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 20 }}>
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            style={{
              backgroundColor: "#667eea",
              color: "white",
              padding: 20,
              borderRadius: 10,
              minWidth: 150,
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{kpi.label}</h3>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold", margin: 0 }}>
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40 }}>
        <IncidentManagement />
      </div>

      <div style={{ marginTop: 40 }}>
        <UserManagement />
      </div>

      <div style={{ marginTop: 40 }}>
        <h2>Settings</h2>
        <p>(To be implemented...)</p>
      </div>
    </div>
  );
}
