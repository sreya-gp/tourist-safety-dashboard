import React, { useState } from "react";

export default function DispatchTool({ incident, policeUnits }) {
  const [dispatchStatus, setDispatchStatus] = useState(null);

  // Simplified nearest unit calculation (demo) - replace with turf.js or similar in real app
  const findNearestUnit = () => {
    if (!incident || !policeUnits || policeUnits.length === 0) return null;

    // For demo, just pick first available police unit
    return policeUnits.find((unit) => unit.status === "available") || null;
  };

  const handleDispatch = () => {
    const nearestUnit = findNearestUnit();
    if (!nearestUnit) {
      setDispatchStatus("No available patrol units at the moment.");
      return;
    }

    // Here, implement actual API call or notification to unit with incident info
    setDispatchStatus(`Incident dispatched to unit ${nearestUnit.name} at ${nearestUnit.position.join(', ')}`);
  };

  return (
    <div style={{ marginTop: 20, padding: 20, border: "1px solid #ccc", borderRadius: 12 }}>
      <h3>Dispatch Tool</h3>
      <p><strong>Selected Incident:</strong> {incident ? incident.id : "None"}</p>
      <button onClick={handleDispatch} className="button-primary" disabled={!incident}>
        Dispatch to Nearest Unit
      </button>
      {dispatchStatus && <p style={{ marginTop: 10 }}>{dispatchStatus}</p>}
    </div>
  );
}
