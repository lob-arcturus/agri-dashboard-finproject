import predictions from "../../data/global_predictions.json";

export { predictions };

export const YEARS = [2009, 2010, 2011, 2012, 2013];

export const CROP_LABELS = {
  Cassava: "Cassava",
  Maize: "Maize",
  "Plantains and others": "Plantains",
  Potatoes: "Potatoes",
  "Rice, paddy": "Rice",
  Sorghum: "Sorghum",
  Soybeans: "Soybeans",
  "Sweet potatoes": "Sweet potatoes",
  Wheat: "Wheat",
  Yams: "Yams",
};

export const COUNTRIES = [...new Set(predictions.map((p) => p.Area))].sort();

export function cropsFor(country) {
  return [...new Set(predictions.filter((p) => p.Area === country).map((p) => p.Item))].sort();
}

export function find(country, crop, year) {
  return predictions.find((p) => p.Area === country && p.Item === crop && p.Year === year);
}

// One row per year for the chart; a missing year stays empty so the lines break
export function history(country, crop) {
  return YEARS.map((year) => {
    const p = find(country, crop, year);
    if (!p) return { year };
    return {
      year,
      actual: p.aktual / 10000,
      ai: p.pred_ai / 10000,
      simple: p.pred_persist / 10000,
      range: [p.bawah / 10000, p.atas / 10000],
    };
  });
}

// Overall scores across all countries, crops and years
function mean(values) {
  return values.reduce((a, b) => a + b, 0) / values.length;
}
export const OVERALL = {
  count: predictions.length,
  maeAi: mean(predictions.map((p) => Math.abs(p.aktual - p.pred_ai))),
  maeSimple: mean(predictions.map((p) => Math.abs(p.aktual - p.pred_persist))),
  coverage: mean(predictions.map((p) => (p.aktual >= p.bawah && p.aktual <= p.atas ? 1 : 0))),
};

export function formatTonnes(hg) {
  return `${(hg / 10000).toFixed(2)} t/ha`;
}
