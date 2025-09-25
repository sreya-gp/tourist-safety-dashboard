import React, { useState, useEffect } from "react";
import MapView from "./MapView";
import DispatchTool from "./DispatchTool";
import EFIRForm from "./EFIRForm";
import IncidentTrendChart from "./IncidentTrendChart";
import AnomalySourceChart from "./AnomalySourceChart";
import { FaExclamationTriangle } from "react-icons/fa";

// TouristProfileModal component
function TouristProfileModal({ isOpen, onClose, tourist }) {
  if (!isOpen || !tourist) return null;

  const blockchainHash = "0x1234abc567ef...890";
  const verified = true;

  return (
    <div style={modalOverlayStyle}>
      <div style={modalStyle}>
        <h2>Tourist Profile</h2>
        <button onClick={onClose} style={closeBtnStyle}>X</button>

        <section>
          <h3>Personal Information</h3>
          <p><strong>Name:</strong> {tourist.name}</p>
          <p><strong>Nationality:</strong> {tourist.nationality}</p>
          <p><strong>Emergency Contact:</strong> {tourist.emergencyContact}</p>
        </section>

        <section>
          <h3>Blockchain Verification</h3>
          <p>Digital ID Hash: {blockchainHash}</p>
          <p>Status: {verified ? "Verified" : "Unverified"}</p>
        </section>

        <section>
          <h3>Last Known Location</h3>
          <p>Timestamp: {tourist.lastSeenTimestamp}</p>
          <p>Coordinates: {tourist.lastSeenCoords}</p>
        </section>
      </div>
    </div>
  );
}

const modalOverlayStyle = {
  position: "fixed",
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 10000,
};

const modalStyle = {
  background: "white",
  padding: "20px 30px",
  borderRadius: "10px",
  width: "400px",
  position: "relative",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  fontFamily: "'Poppins', sans-serif",
};

const closeBtnStyle = {
  position: "absolute",
  top: "15px",
  right: "15px",
  background: "#e53e3e",
  color: "white",
  border: "none",
  borderRadius: "50%",
  width: "30px",
  height: "30px",
  fontWeight: "bold",
  cursor: "pointer",
};

// IncidentManagement component inside this file for brevity
function IncidentManagement({ incidents, setIncidents, onSelectIncident }) {
  const sortedIncidents = [...incidents].sort((a, b) => a.priority - b.priority);

  const updateStatus = (id, newStatus) => {
    setIncidents((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i))
    );
  };

  const activeCount = incidents.filter((i) => i.status !== "Resolved").length;
  const avgResponseTime = "12 mins";
  const touristsInRiskZones = 42;

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Incident Management & Queue</h2>

      <div style={{ display: "flex", gap: "20px", marginBottom: 20 }}>
        <div className="kpi-card">Active Incidents: {activeCount}</div>
        <div className="kpi-card">Avg. Response Time: {avgResponseTime}</div>
        <div className="kpi-card">Tourists in Risk Zones: {touristsInRiskZones}</div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#667eea", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Tourist</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Update Status</th>
            <th>Time Reported</th>
            <th>Select</th>
          </tr>
        </thead>
        <tbody>
          {sortedIncidents.map((incident) => (
            <tr key={incident.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td>{incident.id}</td>
              <td>{incident.type}</td>
              <td>{incident.touristName}</td>
              <td>{incident.priority}</td>
              <td>{incident.status}</td>
              <td>
                <select
                  value={incident.status}
                  onChange={(e) => updateStatus(incident.id, e.target.value)}
                >
                  <option>New</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </td>
              <td>{incident.timeReported}</td>
              <td>
                <button className="button-primary" onClick={() => onSelectIncident(incident)}>
                  Select
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PoliceDashboard({ user }) {
  const [incidents, setIncidents] = useState([
    {
      id: "INC1001",
      type: "Panic Button",
      touristName: "Alice",
      priority: 1,
      status: "New",
      timeReported: "2025-09-25 10:15",
      nationality: "Country A",
      emergencyContact: "+111111",
      lastSeenTimestamp: "2025-09-25 10:14",
      lastSeenCoords: "28.6139° N, 77.2090° E",
    },
    {
      id: "INC1002",
      type: "Geo-Fence Breach",
      touristName: "Bob",
      priority: 3,
      status: "In Progress",
      timeReported: "2025-09-24 22:10",
      nationality: "Country B",
      emergencyContact: "+222222",
      lastSeenTimestamp: "2025-09-24 22:00",
      lastSeenCoords: "28.6152° N, 77.2101° E",
    },
    {
      id: "INC1003",
      type: "AI Anomaly",
      touristName: "Carol",
      priority: 2,
      status: "Resolved",
      timeReported: "2025-09-24 19:45",
      nationality: "Country C",
      emergencyContact: "+333333",
      lastSeenTimestamp: "2025-09-24 19:40",
      lastSeenCoords: "28.6100° N, 77.2070° E",
    },
  ]);

  const [selectedIncident, setSelectedIncident] = useState(null);
  const [sosAlerts, setSosAlerts] = useState([]);
  const [selectedSos, setSelectedSos] = useState(null);
  const [selectedTourist, setSelectedTourist] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const openProfile = (tourist) => {
    setSelectedTourist(tourist);
    setModalOpen(true);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const sosData = {
        id: new Date().getTime(),
        touristName: "John Doe",
        touristID: "T1001",
        liveLocation: "40.7128° N, 74.0060° W",
        contact: "+1234567890",
        emergencyType: "Medical Emergency",
        timestamp: new Date().toLocaleString(),
        assignedPolice: user.name,
        nationality: "Country X",
        emergencyContact: "+123456789",
        lastSeenTimestamp: new Date().toLocaleString(),
        lastSeenCoords: "40.7128° N, 74.0060° W",
      };
      setSosAlerts((prev) => [sosData, ...prev]);
      setSelectedSos(sosData);
    }, 30000);

    return () => clearInterval(timer);
  }, [user.name]);

  const policeUnits = [
    { id: "PU1", name: "Patrol Unit 1", position: [28.612, 77.210], status: "available" },
    { id: "PU2", name: "Patrol Unit 2", position: [28.615, 77.215], status: "on-duty" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Police Dashboard</h1>
      <h3>Welcome, {user.name}</h3>

      <MapView />

      {selectedSos && (
        <div className="sos-popup">
          <h2 style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <FaExclamationTriangle style={{ color: "yellow", fontSize: "1.8rem" }} />
            SOS Emergency Alert
          </h2>
          <p><strong>Name:</strong> {selectedSos.touristName}</p>
          <p><strong>Tourist ID:</strong> {selectedSos.touristID}</p>
          <p><strong>Location:</strong> {selectedSos.liveLocation}</p>
          <p><strong>Contact:</strong> {selectedSos.contact}</p>
          <p><strong>Emergency:</strong> {selectedSos.emergencyType}</p>
          <p><strong>Time Received:</strong> {selectedSos.timestamp}</p>
          <p><strong>Assigned Police:</strong> {selectedSos.assignedPolice}</p>
          <button
            onClick={() => openProfile({
              name: selectedSos.touristName,
              nationality: selectedSos.nationality,
              emergencyContact: selectedSos.emergencyContact,
              lastSeenTimestamp: selectedSos.lastSeenTimestamp,
              lastSeenCoords: selectedSos.lastSeenCoords
            })}
            className="button-primary"
          >
            View Tourist Profile
          </button>
          <button onClick={() => setSelectedSos(null)} className="button-primary" style={{ marginLeft:"10px" }}>
            Close
          </button>
        </div>
      )}

      <IncidentManagement incidents={incidents} setIncidents={setIncidents} onSelectIncident={setSelectedIncident} />

      <DispatchTool incident={selectedIncident} policeUnits={policeUnits} />

      <EFIRForm incident={selectedIncident} />

      <IncidentTrendChart />

      <AnomalySourceChart />

      <TouristProfileModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        tourist={selectedTourist}
      />
    </div>
  );
}
