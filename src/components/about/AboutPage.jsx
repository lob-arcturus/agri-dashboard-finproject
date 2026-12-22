import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import findings from "../../data/findings.json";
import { PageHeader, Card, Note } from "../shared/Card";
import { tooltipStyle } from "../shared/chartStyle";

const EVALUATION_LABELS = {
  "Cara lama: data belum bersih + split acak": "Uncleaned data, random split (the usual shortcut)",
  "Data bersih + split acak": "Cleaned data, random split",
  "Data bersih + split kronologis (uji 2009-2013)": "Cleaned data, tested on 2009–2013 (honest)",
};

const METHOD_LABELS = {
  Persistence: "Same as last year",
  "Persistence + drift": "Last year + usual growth (simple rule)",
  "Persistence + drift + iklim": "Last year + usual growth + climate (AI)",
  "Tren linear": "Straight-line trend",
  "Tren + iklim": "Straight-line trend + climate",
};

const FEATURE_LABELS = {
  "Tahun (tren)": "Year (trend)",
  Pestisida: "Pesticide use",
  "Negara (Area)": "Country",
  "Iklim (suhu, hujan)": "Climate (temperature, rain)",
  "Jenis tanaman (Item)": "Crop type",
  "Riwayat panen (lag1, roll3)": "Harvest history",
};

const SOURCES = [
  { name: "Crop yields (101 countries, 1990–2013)", by: "Kaggle, Crop Yield Prediction Dataset", url: "https://www.kaggle.com/datasets/mrigaankjaswal/crop-yield-prediction-dataset" },
  { name: "Daily weather for Jakarta, Indramayu and Karawang", by: "NASA POWER", url: "https://power.larc.nasa.gov" },
  { name: "El Niño index (ONI v6)", by: "NOAA Climate Prediction Center", url: "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/oni/v6/" },
];

function Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-ink/60 border-b border-forest/20">
            {headers.map((h) => (
              <th key={h} className="py-2 pr-4 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-forest/10">
              {row.map((cell, i) => (
                <td key={i} className="py-2 pr-4 text-ink">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AboutPage() {
  const q = findings.kualitas_data;
  const climateTest = findings.indonesia_iklim_vs_tanpa["Persistence + drift  vs  + iklim"];
  const importance = Object.entries(findings.global_pentingnya_fitur)
    .map(([k, v]) => ({ name: FEATURE_LABELS[k] ?? k, value: v }))
    .sort((a, b) => b.value - a.value);
  const soy = findings.global_efek_suhu_per_tanaman.Soybeans;

  return (
    <div className="space-y-6">
      <PageHeader title="About this project">
        A student project that tests how well crop yields can be predicted from past harvests and climate. It is a{" "}
        <strong>historical simulation</strong>: every prediction covers a year between 1991 and 2013 and is made only
        from the years before it. It does not forecast future harvests.
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <p className="text-sm text-ink/60">Raw rows that were duplicates or unusable</p>
          <p className="text-3xl font-bold text-forest">{q.persen_dibuang}%</p>
          <p className="text-xs text-ink/50">{q.baris_mentah.toLocaleString()} → {q.baris_bersih.toLocaleString()} rows</p>
        </Card>
        <Card>
          <p className="text-sm text-ink/60">Typical error for Indonesia (AI with climate)</p>
          <p className="text-3xl font-bold text-forest">{findings.indonesia_metode["Persistence + drift + iklim"]["MAE_rel_%"].toFixed(1)}%</p>
          <p className="text-xs text-ink/50">2000–2013, six crops</p>
        </Card>
        <Card>
          <p className="text-sm text-ink/60">Global temperature effect</p>
          <p className="text-3xl font-bold text-forest">{findings.global_efek_suhu_persen_per_C}%</p>
          <p className="text-xs text-ink/50">harvest per +1 °C (p = {findings.global_efek_suhu_p})</p>
        </Card>
      </div>

      <Card
        title="Why the testing method matters"
        subtitle="The same kind of model, scored three ways. The shortcut makes it look about three times better than it really is."
      >
        <Table
          headers={["How it was tested", "Average error (hg/ha)", "Relative error", "R²"]}
          rows={Object.entries(findings.cara_evaluasi).map(([k, v]) => [
            EVALUATION_LABELS[k] ?? k, v.MAE.toLocaleString(), `${v["MAE_rel_%"].toFixed(1)}%`, v.R2,
          ])}
        />
      </Card>

      <Card title="Indonesia: AI versus simple rules" subtitle="Predictions for 2000–2013, each year using only earlier years.">
        <Table
          headers={["Method", "Average error (hg/ha)", "Relative error", "R²"]}
          rows={Object.entries(findings.indonesia_metode).map(([k, v]) => [
            METHOD_LABELS[k] ?? k, v.MAE.toLocaleString(), `${v["MAE_rel_%"].toFixed(1)}%`, v.R2,
          ])}
        />
        <Note>
          Adding climate lowered the average error by {climateTest["ΔMAE (kiri − kanan)"]} hg/ha, but the 95% range of
          that improvement runs from {climateTest["CI95 bawah"]} to +{climateTest["CI95 atas"]}, which includes zero. So
          a climate benefit is not proven, though one of up to about 18% cannot be ruled out either.
        </Note>
      </Card>

      <Card
        title="What the global model relies on"
        subtitle="How much the error grows when each group of inputs is scrambled (bigger = more important)."
      >
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={importance} layout="vertical" margin={{ left: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" stroke="#6b7280" />
            <YAxis type="category" dataKey="name" stroke="#6b7280" width={160} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`+${v.toLocaleString()} hg/ha`, "Error increase"]} />
            <Bar dataKey="value" fill="#2d6650" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <Note>
          Harvest history dominates. Within countries, warmer years go with slightly lower harvests (about{" "}
          {findings.global_efek_suhu_persen_per_C}% per +1 °C), most clearly for soybeans (
          {(soy["β suhu"] * 100).toFixed(1)}% per °C, the only crop that passes the strict test).
        </Note>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card title="Limitations">
          <ul className="text-sm text-ink/80 list-disc pl-5 space-y-2">
            <li>Data ends in 2013, so nothing here says what will happen in coming years.</li>
            <li>Yields are national, but the climate comes from three lowland West Java points.</li>
            <li>Data for 2003 is missing, so 2004 cannot be predicted.</li>
            <li>Methods based on harvest history miss sudden shocks, such as potatoes in 2000–2001.</li>
            <li>The climate risk level describes the weather, not the harvest.</li>
          </ul>
        </Card>

        <Card title="Data sources and credits">
          <ul className="text-sm space-y-3">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <p className="text-ink font-medium">{s.name}</p>
                <a href={s.url} target="_blank" rel="noreferrer" className="text-forest underline break-all">
                  {s.by}
                </a>
              </li>
            ))}
          </ul>
          <Note>
            Built for COMP6056001 Artificial Intelligence. The interface is adapted from a Figma community design, and AI
            assistance was used during development.
          </Note>
        </Card>
      </div>
    </div>
  );
}
