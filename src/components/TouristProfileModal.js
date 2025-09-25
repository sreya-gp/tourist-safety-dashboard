import React from "react";

export default function TouristProfileModal({ isOpen, onClose, tourist }) {
  if (!isOpen || !tourist) return null;

  // In real app, blockchainHash and verified could come from API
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
