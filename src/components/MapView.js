import React from "react";
import {
  MapContainer,
  TileLayer,
  Popup,
  Polygon,
  CircleMarker,
  Polyline,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useMap } from "react-leaflet";
import "leaflet.heat";

// HeatmapLayer component to add heatmap layer on map
function HeatmapLayer({ points }) {
  const map = useMap();

  React.useEffect(() => {
    if (!map) return;

    const heatLayer = window.L.heatLayer(points, { radius: 25, blur: 15, maxZoom: 17 });
    heatLayer.addTo(map);

    return () => {
      heatLayer.remove();
    };
  }, [map, points]);

  return null;
}

const center = [28.6139, 77.209]; // Example center for map (Delhi)

// Example points for heat map (lat, lng)
const heatPoints = [
  [28.6133, 77.2089],
  [28.614, 77.2102],
  [28.6156, 77.2075],
  [28.6124, 77.2095],
  [28.6112, 77.2067],
];

// Example tourists locations and police units (for demo)
const tourists = [
  { id: 1, name: "Tourist A", position: [28.612, 77.21], status: "safe" },
  { id: 2, name: "Tourist B", position: [28.613, 77.215], status: "distress" },
];

const policeUnits = [
  { id: 1, name: "Unit 1", position: [28.61, 77.205], status: "available" },
  { id: 2, name: "Unit 2", position: [28.615, 77.208], status: "on-duty" },
];

// Helpers to pick colors for markers
const getMarkerColor = (status) => {
  switch (status) {
    case "distress":
      return "red";
    case "caution":
      return "yellow";
    case "safe":
    default:
      return "green";
  }
};

const getPoliceIcon = (status) => {
  return status === "available" ? "blue" : "orange";
};

export default function MapView() {
  return (
    <MapContainer center={center} zoom={14} style={{ height: "600px", width: "100%" }}>
      <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* Heatmap overlay */}
      <HeatmapLayer points={heatPoints} />

      {/* High-Risk Zone polygon example */}
      <Polygon
        positions={[
          [28.62, 77.20],
          [28.62, 77.22],
          [28.60, 77.22],
          [28.60, 77.20],
        ]}
        pathOptions={{ color: "red", fillOpacity: 0.2 }}
      />

      {/* Tourists markers */}
      {tourists.map((tourist) => (
        <CircleMarker
          key={tourist.id}
          center={tourist.position}
          pathOptions={{ color: getMarkerColor(tourist.status), fillOpacity: 0.7 }}
          radius={10}
        >
          <Popup>
            <b>{tourist.name}</b> - Status: {tourist.status}
          </Popup>
        </CircleMarker>
      ))}

      {/* Police patrol units */}
      {policeUnits.map((unit) => (
        <CircleMarker
          key={unit.id}
          center={unit.position}
          pathOptions={{ color: getPoliceIcon(unit.status), fillOpacity: 0.7 }}
          radius={10}
        >
          <Popup>
            <b>{unit.name}</b> - {unit.status}
          </Popup>
        </CircleMarker>
      ))}

      {/* Anomaly example path */}
      <Polyline
        positions={[
          [28.613, 77.20],
          [28.615, 77.22],
          [28.60, 77.22],
        ]}
        pathOptions={{ color: "purple", dashArray: "8, 12" }}
      />
    </MapContainer>
  );
}
