import { Sprout, Target, Ruler } from "lucide-react";
import { AI_METHOD, SIMPLE_METHOD, CROP_LABELS, findPrediction, formatTonnes } from "./overviewData";

export default function PredictionCard({ crop, year }) {
  const ai = findPrediction(crop, year, AI_METHOD);
  const simple = findPrediction(crop, year, SIMPLE_METHOD);

  const aiError = Math.abs(ai.pred - ai.aktual) / ai.aktual;
  const simpleError = Math.abs(simple.pred - simple.aktual) / simple.aktual;
  const insideRange = ai.aktual >= ai.bawah && ai.aktual <= ai.atas;

  return (
    <div className="bg-forest rounded-xl p-6 shadow-lg text-white">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-12 h-12 bg-white/15 rounded-lg flex items-center justify-center">
          <Sprout className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm text-white/70">AI prediction (with climate)</p>
          <h3 className="text-2xl font-bold">
            {CROP_LABELS[crop]}, {year}
          </h3>
        </div>
      </div>

      <p className="text-5xl font-bold mb-1">{formatTonnes(ai.pred)}</p>
      <p className="text-sm text-white/80 mb-6">
        80% range: {formatTonnes(ai.bawah)} – {formatTonnes(ai.atas)}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
            <Target className="w-4 h-4" /> Actual harvest
          </div>
          <p className="text-xl font-semibold">{formatTonnes(ai.aktual)}</p>
          <p className="text-xs text-white/70 mt-1">
            AI was off by {(aiError * 100).toFixed(1)}% ·{" "}
            {insideRange ? "inside the range" : "outside the range"}
          </p>
        </div>

        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
            <Ruler className="w-4 h-4" /> Simple rule
          </div>
          <p className="text-xl font-semibold">{formatTonnes(simple.pred)}</p>
          <p className="text-xs text-white/70 mt-1">
            Last year + usual growth · off by {(simpleError * 100).toFixed(1)}%
          </p>
        </div>
      </div>
    </div>
  );
}
