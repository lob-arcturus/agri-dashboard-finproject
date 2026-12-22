import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer,
} from "recharts";
import { CROP_LABELS, cropHistory } from "./overviewData";

export default function HistoryChart({ crop, year }) {
  const data = cropHistory(crop);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-forest/20">
      <h3 className="text-lg font-semibold text-ink mb-1">{CROP_LABELS[crop]}: predicted vs actual, 2000–2013</h3>
      <p className="text-sm text-ink/60 mb-4">Tonnes per hectare. The shaded band is the AI's 80% range.</p>

      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="year" stroke="#6b7280" />
          <YAxis stroke="#6b7280" domain={["auto", "auto"]} tickFormatter={(v) => v.toFixed(1)} />
          <Tooltip
            formatter={(value, name) =>
              Array.isArray(value) ? [`${value[0].toFixed(2)} – ${value[1].toFixed(2)}`, name] : [value.toFixed(2), name]
            }
            contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }}
          />
          <Legend />
          <ReferenceLine x={year} stroke="#ff5555" strokeWidth={2} />
          <Area dataKey="range" name="80% range" fill="#2d6650" fillOpacity={0.15} stroke="none" />
          <Line dataKey="actual" name="Actual" stroke="#00995e" strokeWidth={3} dot={{ r: 3 }} />
          <Line dataKey="ai" name="AI (with climate)" stroke="#2d6650" strokeWidth={3} dot={{ r: 3 }} />
          <Line dataKey="simple" name="Simple rule (without climate)" stroke="#001e08" strokeWidth={3} strokeDasharray="5 5" dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
