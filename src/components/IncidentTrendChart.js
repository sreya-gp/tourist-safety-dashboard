import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Sample incident trend data for last 30 days
const data = [
  { date: "2025-08-28", incidents: 2 },
  { date: "2025-08-29", incidents: 5 },
  { date: "2025-08-30", incidents: 3 },
  { date: "2025-08-31", incidents: 7 },
  { date: "2025-09-01", incidents: 4 },
  { date: "2025-09-02", incidents: 8 },
  { date: "2025-09-03", incidents: 6 },
  { date: "2025-09-04", incidents: 7 },
  // complete with more days as needed
];

export default function IncidentTrendChart() {
  return (
    <div style={{ width: "100%", height: 300, marginTop: 30 }}>
      <h3>Incident Trend - Last 30 Days</h3>
      <ResponsiveContainer>
        <LineChart
          data={data}
          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="incidents"
            stroke="#4c51bf"
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
