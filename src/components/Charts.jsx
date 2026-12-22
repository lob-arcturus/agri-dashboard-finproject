import { useState, useEffect } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

// Placeholder data typed straight into the file (later this can come from your API)
const initialMoistureData = [
  { time: "00:00", moisture: 68, optimal: 65 },
  { time: "04:00", moisture: 66, optimal: 65 },
  { time: "08:00", moisture: 62, optimal: 65 },
  { time: "12:00", moisture: 58, optimal: 65 },
  { time: "16:00", moisture: 63, optimal: 65 },
  { time: "20:00", moisture: 65, optimal: 65 },
  { time: "Now", moisture: 65, optimal: 65 },
];

const waterUsageData = [
  { day: "Mon", usage: 450 },
  { day: "Tue", usage: 380 },
  { day: "Wed", usage: 520 },
  { day: "Thu", usage: 410 },
  { day: "Fri", usage: 490 },
  { day: "Sat", usage: 350 },
  { day: "Sun", usage: 420 },
];

const cropDistributionData = [
  { name: "Wheat", value: 35, color: "#f59e0b" },
  { name: "Corn", value: 25, color: "#eab308" },
  { name: "Rice", value: 20, color: "#84cc16" },
  { name: "Vegetables", value: 15, color: "#22c55e" },
  { name: "Others", value: 5, color: "#10b981" },
];

const tooltipStyle = { backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" };

export default function Charts({ soilMoisture }) {
  const [moistureData, setMoistureData] = useState(initialMoistureData);

  // Whenever soilMoisture changes, replace the "Now" point at the end of the line
  useEffect(() => {
    setMoistureData((prev) => {
      const newData = [...prev];
      newData[newData.length - 1] = { time: "Now", moisture: soilMoisture, optimal: 65 };
      return newData;
    });
  }, [soilMoisture]);

  return (
    <div className="space-y-6">
      {/* Line chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
        <h3 className="text-lg font-semibold text-stone-800 mb-4 flex items-center gap-2">
          Soil Moisture Trends (24 Hours)
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={moistureData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend />
            <Line
              type="monotone"
              dataKey="moisture"
              stroke="#3b82f6"
              strokeWidth={3}
              name="Current Moisture (%)"
              dot={{ fill: "#3b82f6", r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="optimal"
              stroke="#22c55e"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Optimal Level (%)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
          <h3 className="text-lg font-semibold text-stone-800 mb-4">Water Usage (Weekly)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={waterUsageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="usage" fill="#10b981" name="Liters" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
          <h3 className="text-lg font-semibold text-stone-800 mb-4">Crop Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={cropDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={90}
                dataKey="value"
              >
                {cropDistributionData.map((entry) => (
                  <Cell key={`crop-${entry.name}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
