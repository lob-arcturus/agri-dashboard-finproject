import { useState } from "react";
import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer,
} from "recharts";
import { Globe, Target, Ruler } from "lucide-react";
import { PageHeader, Card, Note } from "../shared/Card";
import { tooltipStyle } from "../shared/chartStyle";
import { COUNTRIES, CROP_LABELS, YEARS, OVERALL, cropsFor, find, history, formatTonnes } from "./globalData";

export default function PredictionsPage() {
  const [country, setCountry] = useState("Indonesia");
  const [crop, setCrop] = useState("Rice, paddy");
  const [year, setYear] = useState(2010);

  const crops = cropsFor(country);
  // When switching country, fall back to its first crop if the current one isn't grown there
  const activeCrop = crops.includes(crop) ? crop : crops[0];
  const p = find(country, activeCrop, year);
  const data = history(country, activeCrop);

  return (
    <div className="space-y-6">
      <PageHeader title="Global predictions, 2009–2013">
        The global model's one-year-ahead predictions for 101 countries and 10 crops. Each year is predicted using only
        the years before it, the same honest test as the Indonesia page.
      </PageHeader>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="Choose a country, crop and year">
          <label className="block text-sm font-medium text-ink/70 mb-2" htmlFor="country-select">
            Country
          </label>
          <select
            id="country-select"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-forest/30 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-forest mb-4"
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <p className="text-sm font-medium text-ink/70 mb-2">Crop</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {crops.map((c) => (
              <button
                key={c}
                onClick={() => setCrop(c)}
                className={`px-3 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                  activeCrop === c
                    ? "bg-forest border-forest text-white"
                    : "bg-white border-forest/20 text-ink hover:border-forest/50"
                }`}
              >
                {CROP_LABELS[c] ?? c}
              </button>
            ))}
          </div>

          <p className="text-sm font-medium text-ink/70 mb-2">Year</p>
          <div className="grid grid-cols-5 gap-2">
            {YEARS.map((y) => (
              <button
                key={y}
                onClick={() => setYear(y)}
                className={`py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                  year === y ? "bg-forest border-forest text-white" : "bg-white border-forest/20 text-ink hover:border-forest/50"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </Card>

        <div className="xl:col-span-2 bg-forest rounded-xl p-6 shadow-lg text-white">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-white/15 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-white/70">AI prediction (global model)</p>
              <h3 className="text-2xl font-bold">
                {CROP_LABELS[activeCrop] ?? activeCrop} in {country}, {year}
              </h3>
            </div>
          </div>

          {p ? (
            <>
              <p className="text-5xl font-bold mb-1">{formatTonnes(p.pred_ai)}</p>
              <p className="text-sm text-white/80 mb-6">
                80% range: {formatTonnes(p.bawah)} – {formatTonnes(p.atas)}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
                    <Target className="w-4 h-4" /> Actual harvest
                  </div>
                  <p className="text-xl font-semibold">{formatTonnes(p.aktual)}</p>
                  <p className="text-xs text-white/70 mt-1">
                    AI was off by {((100 * Math.abs(p.pred_ai - p.aktual)) / p.aktual).toFixed(1)}% ·{" "}
                    {p.aktual >= p.bawah && p.aktual <= p.atas ? "inside the range" : "outside the range"}
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
                    <Ruler className="w-4 h-4" /> Same as last year
                  </div>
                  <p className="text-xl font-semibold">{formatTonnes(p.pred_persist)}</p>
                  <p className="text-xs text-white/70 mt-1">
                    off by {((100 * Math.abs(p.pred_persist - p.aktual)) / p.aktual).toFixed(1)}%
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className="text-white/80">
              No prediction for this year: the data has no harvest for the year before, so it can't be predicted.
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card
          title={`${CROP_LABELS[activeCrop] ?? activeCrop} in ${country}, 2009–2013`}
          subtitle="Tonnes per hectare. The shaded band is the AI's 80% range."
          className="xl:col-span-2"
        >
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={["auto", "auto"]} tickFormatter={(v) => v.toFixed(1)} />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value, name) =>
                  Array.isArray(value) ? [`${value[0].toFixed(2)} – ${value[1].toFixed(2)}`, name] : [value.toFixed(2), name]
                }
              />
              <Legend />
              <ReferenceLine x={year} stroke="#eec044" strokeWidth={2} />
              <Area dataKey="range" name="80% range" fill="#2d6650" fillOpacity={0.15} stroke="none" />
              <Line dataKey="actual" name="Actual" stroke="#001e08" strokeWidth={3} dot={{ r: 4 }} />
              <Line dataKey="ai" name="AI" stroke="#2d6650" strokeWidth={2} dot={{ r: 3 }} />
              <Line dataKey="simple" name="Same as last year" stroke="#eec044" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Across all countries and crops" subtitle={`${OVERALL.count.toLocaleString()} predictions, 2009–2013`}>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-ink/60">AI average error</p>
              <p className="text-2xl font-bold text-forest">{formatTonnes(OVERALL.maeAi)}</p>
            </div>
            <div>
              <p className="text-sm text-ink/60">"Same as last year" average error</p>
              <p className="text-2xl font-bold text-ink">{formatTonnes(OVERALL.maeSimple)}</p>
            </div>
            <div>
              <p className="text-sm text-ink/60">Actual harvest inside the 80% range</p>
              <p className="text-2xl font-bold text-ink">{(OVERALL.coverage * 100).toFixed(0)}%</p>
            </div>
          </div>
          <Note>
            Worldwide, the AI is only slightly better than repeating last year's harvest, and its range is much wider than
            for Indonesia (about ±17%), because it has to cover very different countries with one model.
          </Note>
        </Card>
      </div>
    </div>
  );
}
