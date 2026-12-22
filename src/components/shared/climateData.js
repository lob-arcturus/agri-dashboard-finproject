import climate from "../../data/indonesia_climate.json";
import predictions from "../../data/indonesia_predictions.json";

export { climate };

// Every year from 1990 to 2013; years missing from the data (2003) become empty rows,
// so charts show a gap instead of joining 2002 straight to 2004.
export function climateByYear() {
  return Array.from({ length: 24 }, (_, i) => 1990 + i).map(
    (year) => climate.find((c) => c.Year === year) ?? { Year: year }
  );
}

export function ensoLabel(oni) {
  if (oni >= 0.5) return "El Niño";
  if (oni <= -0.5) return "La Niña";
  return "Neutral";
}

// Same method as pandas .quantile() (linear interpolation), so the thresholds match the notebook
function quantile(values, q) {
  const s = [...values].sort((a, b) => a - b);
  const pos = (s.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
}

export const WET_THRESHOLD = quantile(climate.map((c) => c.rain_basah), 1 / 3);
export const DRY_THRESHOLD = quantile(climate.map((c) => c.rain_kering), 1 / 3);

// Which of the three risk points a year received (the rule from the notebook, Change C)
export function riskReasons(c) {
  return {
    elNino: Math.max(c.oni_djf, c.oni_son_prev) >= 0.5,
    dryWetSeason: c.rain_basah <= WET_THRESHOLD,
    dryDrySeason: c.rain_kering <= DRY_THRESHOLD,
  };
}

export const RISK_STYLES = {
  rendah: { label: "Low", tile: "bg-forest/15 text-forest border-forest/30", dot: "#2d6650" },
  sedang: { label: "Medium", tile: "bg-gold/30 text-ink border-gold", dot: "#eec044" },
  tinggi: { label: "High", tile: "bg-red-100 text-red-700 border-red-300", dot: "#dc2626" },
};

// Average harvest change versus the previous year, across the six crops, per year.
// "Persistence" predicts exactly last year's harvest, so actual / persistence - 1 = yearly change.
export function harvestChangeByYear() {
  const byYear = {};
  predictions
    .filter((p) => p.metode === "Persistence")
    .forEach((p) => {
      (byYear[p.Year] ??= []).push(p.aktual / p.pred - 1);
    });
  return Object.entries(byYear).map(([year, changes]) => ({
    year: Number(year),
    change: (100 * changes.reduce((a, b) => a + b, 0)) / changes.length,
  }));
}
