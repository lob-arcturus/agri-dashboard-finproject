import { useState } from "react";
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";
import { Check, Minus } from "lucide-react";
import { PageHeader, Card, Note } from "../shared/Card";
import { tooltipStyle } from "../shared/chartStyle";
import {
  climate, ensoLabel, riskReasons, RISK_STYLES, WET_THRESHOLD, DRY_THRESHOLD, harvestChangeByYear,
} from "../shared/climateData";

function Reason({ active, children }) {
  return (
    <li className={`flex items-center gap-2 ${active ? "text-ink" : "text-ink/40"}`}>
      {active ? <Check className="w-4 h-4 text-red-600" /> : <Minus className="w-4 h-4" />}
      {children}
    </li>
  );
}

export default function RisksPage() {
  const [selected, setSelected] = useState(1997);
  const year = climate.find((c) => c.Year === selected);
  const reasons = riskReasons(year);

  // Harvest change per year, coloured by that year's risk level
  const riskOf = Object.fromEntries(climate.map((c) => [c.Year, c.risiko]));
  const changes = harvestChangeByYear().map((d) => ({ ...d, risiko: riskOf[d.year] }));

  // Average harvest change per risk level
  const summary = ["rendah", "sedang", "tinggi"].map((level) => {
    const rows = changes.filter((d) => d.risiko === level);
    const avg = rows.reduce((sum, d) => sum + d.change, 0) / rows.length;
    return { level, years: rows.length, avg };
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Climate risk per year">
        Each year gets a risk level from its climate, using a rule fixed before it was compared with any harvest.
        Click a year to see why it got its level.
      </PageHeader>

      <Card title="The rule">
        <p className="text-sm text-ink/80">A year gets one point for each of these:</p>
        <ul className="text-sm text-ink/80 list-disc pl-5 mt-2 space-y-1">
          <li>El Niño: the El Niño index (Dec–Feb, or Sep–Nov of the year before) is 0.5 or higher</li>
          <li>Dry wet season: wet-season rain is among the driest third of 1990–2013 (≤ {Math.round(WET_THRESHOLD)} mm)</li>
          <li>Dry dry season: dry-season rain is among the driest third of 1990–2013 (≤ {Math.round(DRY_THRESHOLD)} mm)</li>
        </ul>
        <p className="text-sm text-ink/80 mt-2">0 points = low, 1 point = medium, 2 or 3 points = high.</p>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="1990–2013" subtitle="No data for 2003." className="xl:col-span-2">
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2">
            {climate.map((c) => {
              const style = RISK_STYLES[c.risiko];
              return (
                <button
                  key={c.Year}
                  onClick={() => setSelected(c.Year)}
                  className={`rounded-lg border-2 py-3 text-center transition-all ${style.tile} ${
                    selected === c.Year ? "ring-2 ring-ink ring-offset-2" : "hover:scale-105"
                  }`}
                >
                  <p className="font-semibold">{c.Year}</p>
                  <p className="text-xs">{style.label}</p>
                </button>
              );
            })}
          </div>
        </Card>

        <Card title={`${selected}: ${RISK_STYLES[year.risiko].label} risk`} subtitle={`${year.skor_risiko} of 3 points`}>
          <ul className="space-y-2 text-sm">
            <Reason active={reasons.elNino}>
              El Niño index 0.5 or higher (highest: {Math.max(year.oni_djf, year.oni_son_prev)},{" "}
              {ensoLabel(Math.max(year.oni_djf, year.oni_son_prev))})
            </Reason>
            <Reason active={reasons.dryWetSeason}>Dry wet season ({Math.round(year.rain_basah)} mm)</Reason>
            <Reason active={reasons.dryDrySeason}>Dry dry season ({Math.round(year.rain_kering)} mm)</Reason>
          </ul>
        </Card>
      </div>

      <Card
        title="Did high-risk years have worse harvests?"
        subtitle="Average harvest change versus the year before, across the six crops. Bars are coloured by that year's risk level."
      >
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={changes}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="year" stroke="#6b7280" />
            <YAxis stroke="#6b7280" tickFormatter={(v) => `${v.toFixed(0)}%`} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v.toFixed(1)}%`, "Harvest change"]} />
            <ReferenceLine y={0} stroke="#001e08" />
            <Bar dataKey="change" radius={[4, 4, 0, 0]}>
              {changes.map((d) => (
                <Cell key={d.year} fill={RISK_STYLES[d.risiko].dot} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          {summary.map((s) => (
            <div key={s.level} className={`rounded-lg border-2 p-4 ${RISK_STYLES[s.level].tile}`}>
              <p className="text-sm font-medium">{RISK_STYLES[s.level].label} risk</p>
              <p className="text-2xl font-bold">
                {s.avg >= 0 ? "+" : ""}
                {s.avg.toFixed(1)}%
              </p>
              <p className="text-xs">average over {s.years} years</p>
            </div>
          ))}
        </div>

        <Note>
          In these 12 years, high-risk years did not have worse harvests; the two high-risk years even grew faster than
          average. With so few years, this check can neither confirm nor reject the rule. That is why the risk level describes that year's climate and is
          not a harvest forecast. The rule was deliberately not changed after seeing this. Years 2000–2013 only, since
          harvest change needs a prediction for that year.
        </Note>
      </Card>
    </div>
  );
}
