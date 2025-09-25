import React, { useState } from "react";

const dummyIncidents = [
  {
    id: "INC001",
    type: "Panic Button",
    touristName: "Alice",
    priority: 1,
    status: "New",
    timeReported: "2025-09-20 10:45",
  },
  {
    id: "INC002",
    type: "Geo-Fence Breach",
    touristName: "Bob",
    priority: 2,
    status: "In Progress",
    timeReported: "2025-09-21 11:10",
  },
  {
    id: "INC003",
    type: "AI Anomaly",
    touristName: "Carol",
    priority: 3,
    status: "Resolved",
    timeReported: "2025-09-22 14:25",
  },
];

export default function IncidentManagement() {
  const [incidents, setIncidents] = useState(dummyIncidents);
  const [filterStatus, setFilterStatus] = useState("");

  const updateStatus = (id, newStatus) => {
    setIncidents((prev) =>
      prev.map((incident) =>
        incident.id === id ? { ...incident, status: newStatus } : incident
      )
    );
  };

  const filteredIncidents = filterStatus
    ? incidents.filter((incident) => incident.status === filterStatus)
    : incidents;

  return (
    <div>
      <h2>Incident Management</h2>

      <label>
        Filter by Status:{" "}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ marginBottom: 15 }}
        >
          <option value="">All</option>
          <option value="New">New</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </label>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#667eea", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Tourist</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Time Reported</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredIncidents.length ? (
            filteredIncidents.map(
              ({ id, type, touristName, priority, status, timeReported }) => (
                <tr key={id} style={{ borderBottom: "1px solid #ccc" }}>
                  <td>{id}</td>
                  <td>{type}</td>
                  <td>{touristName}</td>
                  <td>{priority}</td>
                  <td>{status}</td>
                  <td>{timeReported}</td>
                  <td>
                    <select
                      value={status}
                      onChange={(e) => updateStatus(id, e.target.value)}
                    >
                      <option>New</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </td>
                </tr>
              )
            )
          ) : (
            <tr>
              <td colSpan={7} style={{ textAlign: "center", padding: 20 }}>
                No incidents found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
