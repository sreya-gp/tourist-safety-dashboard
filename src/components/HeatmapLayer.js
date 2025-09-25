import { useEffect } from "react";
import { useMap } from "react-leaflet";
import "leaflet.heat";

function HeatmapLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const heatLayer = window.L.heatLayer(points, { radius: 25, blur: 15, maxZoom: 17 });
    heatLayer.addTo(map);

    // Cleanup on unmount
    return () => {
      heatLayer.remove();
    };
  }, [map, points]);

  return null;
}

export default HeatmapLayer;
