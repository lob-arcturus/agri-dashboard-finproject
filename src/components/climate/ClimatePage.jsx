import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer,
} from "recharts";
import findings from "../../data/findings.json";
import { PageHeader, Card, Note } from "../shared/Card";
import { tooltipStyle } from "../shared/chartStyle";
import { climateByYear } from "../shared/climateData";

// Plain-language names for the notebook's climate columns
const VARIABLE_LABELS = {
  temp: "Average temperature",
  rain_basah: "Wet-season rain (Nov–Apr)",
  rain_kering: "Dry-season rain (May–Oct)",
  rad: "Sunlight",
  rh: "Humidity",
  oni_djf: "El Niño index, Dec–Feb",
  oni_mam: "El Niño index, Mar–May",
  oni_son_prev: "El Niño index, Sep–Nov of the year before",
};

export default function ClimatePage() {
  const data = climateByYear();
  const correlations = Object.entries(findings.indonesia_korelasi_iklim);

  return (
    <div className="space-y-6">
      <PageHeader title="Climate, 1990–2013">
        Yearly climate averaged over three West Java points (Jakarta, Indramayu, Karawang) from NASA POWER, plus the
        El Niño index (ONI) from NOAA. There is no data for 2003.
      </PageHeader>

      <Card title="Rainfall per season" subtitle="Total rainfall in millimetres, split into the wet and dry season.">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="Year" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} mm`} />
            <Legend />
            <Bar dataKey="rain_basah" name="Wet season (Nov–Apr)" fill="#2d6650" radius={[4, 4, 0, 0]} />
            <Bar dataKey="rain_kering" name="Dry season (May–Oct)" fill="#eec044" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card
          title="El Niño and La Niña"
          subtitle="Above +0.5 counts as El Niño (usually drier in Indonesia), below −0.5 as La Niña (usually wetter)."
        >
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="Year" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[-2.5, 2.5]} ticks={[-2, -1, -0.5, 0, 0.5, 1, 2]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <ReferenceLine y={0.5} stroke="#dc2626" strokeDasharray="4 4" />
              <ReferenceLine y={-0.5} stroke="#2563eb" strokeDasharray="4 4" />
              <Line dataKey="oni_djf" name="Dec–Feb" stroke="#001e08" strokeWidth={2} dot={{ r: 3 }} />
              <Line dataKey="oni_mam" name="Mar–May" stroke="#2d6650" strokeWidth={2} dot={false} />
              <Line dataKey="oni_son_prev" name="Sep–Nov (year before)" stroke="#eec044" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <Note>
            The three seasons move almost together (correlation 0.79–0.95), because one El Niño or La Niña usually
            lasts from one autumn into the next spring.
          </Note>
        </Card>

        <Card title="Average temperature" subtitle="Yearly mean at 2 metres, °C.">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="Year" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={["auto", "auto"]} tickFormatter={(v) => v.toFixed(1)} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v.toFixed(2)} °C`} />
              <Line dataKey="temp" name="Temperature" stroke="#2d6650" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card
        title="Does the climate explain good and bad harvest years?"
        subtitle="Correlation between each climate variable and how far harvests landed above or below their long-term trend (all six crops)."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink/60 border-b border-forest/20">
                <th className="py-2 pr-4 font-medium">Climate variable</th>
                <th className="py-2 pr-4 font-medium">Correlation (r)</th>
                <th className="py-2 pr-4 font-medium">p-value</th>
                <th className="py-2 font-medium">Strong enough to count?</th>
              </tr>
            </thead>
            <tbody>
              {correlations.map(([key, row]) => {
                const passed = Object.entries(row).find(([k]) => k.startsWith("lolos"))?.[1];
                return (
                  <tr key={key} className="border-b border-forest/10">
                    <td className="py-2 pr-4 text-ink">{VARIABLE_LABELS[key] ?? key}</td>
                    <td className="py-2 pr-4 text-ink">{row["Pearson r"].toFixed(2)}</td>
                    <td className="py-2 pr-4 text-ink">{row.p.toFixed(3)}</td>
                    <td className="py-2 text-ink">{passed ? "Yes" : "No"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <Note>
          With eight variables tested, a result only counts below p = 0.006 (Bonferroni correction). None pass. The
          strongest signal is wet-season rain (r = 0.38): wetter rainy seasons tend to go with better harvests, but 23
          years are too few to be sure.
        </Note>
      </Card>
    </div>
  );
}
