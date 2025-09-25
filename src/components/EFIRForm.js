import React from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import EFIRDocument from "./EFIRDocument";

export default function EFIRForm({ incident }) {
  if (!incident) return <p>Please select an incident to generate E-FIR.</p>;

  return (
    <div style={{ marginTop: 20, padding: 20, border: "1px solid #ccc", borderRadius: 12 }}>
      <h3>E-FIR Generation</h3>
      {/* Display form details if you want to allow edits */}

      <PDFDownloadLink
        document={<EFIRDocument incident={incident} />}
        fileName={`${incident.id}_E-FIR.pdf`}
        style={{
          marginTop: 20,
          padding: "12px 24px",
          backgroundColor: "#4c51bf",
          color: "white",
          borderRadius: 8,
          textDecoration: "none",
          fontWeight: "bold",
          display: "inline-block",
          cursor: "pointer",
        }}
      >
        {({ loading }) => (loading ? "Preparing document..." : "Download E-FIR PDF")}
      </PDFDownloadLink>
    </div>
  );
}
