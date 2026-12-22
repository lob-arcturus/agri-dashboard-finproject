import predictions from "../../data/indonesia_predictions.json";
import climate from "../../data/indonesia_climate.json";

// The two methods the overview compares
export const AI_METHOD = "Persistence + drift + iklim"; // AI with climate
export const SIMPLE_METHOD = "Persistence + drift"; // simple rule: last year + usual growth

// Friendlier names for the crops in the data
export const CROP_LABELS = {
  "Rice, paddy": "Rice",
  Maize: "Maize",
  Cassava: "Cassava",
  Soybeans: "Soybeans",
  Potatoes: "Potatoes",
  "Sweet potatoes": "Sweet potatoes",
};

export const CROPS = Object.keys(CROP_LABELS);

// Years that have predictions (2003 and 2004 are missing in the source data)
export const YEARS = [...new Set(predictions.map((p) => p.Year))].sort((a, b) => a - b);

// The data is in hectograms per hectare; 10,000 hg = 1 tonne
export function toTonnes(hg) {
  return hg / 10000;
}

export function formatTonnes(hg) {
  return `${toTonnes(hg).toFixed(2)} t/ha`;
}

export function findPrediction(crop, year, method) {
  return predictions.find((p) => p.Item === crop && p.Year === year && p.metode === method);
}

export function findClimate(year) {
  return climate.find((c) => c.Year === year);
}

// All years for one crop, shaped for the chart
export function cropHistory(crop) {
  return YEARS.map((year) => {
    const ai = findPrediction(crop, year, AI_METHOD);
    const simple = findPrediction(crop, year, SIMPLE_METHOD);
    return {
      year,
      actual: toTonnes(ai.aktual),
      ai: toTonnes(ai.pred),
      simple: toTonnes(simple.pred),
      range: [toTonnes(ai.bawah), toTonnes(ai.atas)],
    };
  });
}
