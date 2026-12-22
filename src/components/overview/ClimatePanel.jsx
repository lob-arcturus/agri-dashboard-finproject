import { CloudRain, Sun, Thermometer, Waves } from "lucide-react";
import { findClimate } from "./overviewData";

// Fixed class names per risk level (Tailwind needs them written out in full)
const RISK_STYLES = {
  rendah: { label: "Low", badge: "bg-forest/15 text-forest" },
  sedang: { label: "Medium", badge: "bg-gold/30 text-ink" },
  tinggi: { label: "High", badge: "bg-red-100 text-red-700" },
};

function ensoLabel(oni) {
  if (oni >= 0.5) return "El Niño";
  if (oni <= -0.5) return "La Niña";
  return "Neutral";
}

export default function ClimatePanel({ year }) {
  const c = findClimate(year);
  const risk = RISK_STYLES[c.risiko];

  const items = [
    { icon: Waves, label: "ENSO (Dec–Feb)", value: `${ensoLabel(c.oni_djf)} (${c.oni_djf})` },
    { icon: Sun, label: "Dry-season rain (May–Oct)", value: `${Math.round(c.rain_kering)} mm` },
    { icon: CloudRain, label: "Wet-season rain (Nov–Apr)", value: `${Math.round(c.rain_basah)} mm` },
    { icon: Thermometer, label: "Average temperature", value: `${c.temp.toFixed(1)} °C` },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-forest/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-ink">Climate in {year}</h3>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${risk.badge}`}>
          {risk.label} climate risk
        </span>
      </div>

      <div className="space-y-3">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-ink/70">
              <Icon className="w-4 h-4 text-forest" />
              {label}
            </div>
            <span className="text-sm font-semibold text-ink">{value}</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-ink/50 mt-4 pt-4 border-t border-forest/10">
        Risk describes that year's climate (El Niño, dry wet season, dry dry season), averaged over Jakarta,
        Indramayu and Karawang. It is not a forecast of the harvest.
      </p>
    </div>
  );
}
