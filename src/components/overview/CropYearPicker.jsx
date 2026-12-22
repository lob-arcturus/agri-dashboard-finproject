import { CROPS, CROP_LABELS, YEARS } from "./overviewData";

export default function CropYearPicker({ crop, setCrop, year, setYear }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-forest/20">
      <h3 className="text-lg font-semibold text-ink mb-4">Choose a crop and year</h3>

      {/* Crop buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
        {CROPS.map((c) => (
          <button
            key={c}
            onClick={() => setCrop(c)}
            className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
              crop === c
                ? "bg-forest border-forest text-white shadow-md"
                : "bg-white border-forest/20 text-ink hover:border-forest/50"
            }`}
          >
            {CROP_LABELS[c]}
          </button>
        ))}
      </div>

      {/* Year dropdown */}
      <label className="block text-sm font-medium text-ink/70 mb-2" htmlFor="year-select">
        Year
      </label>
      <select
        id="year-select"
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        className="w-full px-4 py-2 rounded-lg border border-forest/30 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-forest"
      >
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
      <p className="text-xs text-ink/50 mt-2">
        Historical simulation: each year is predicted using only the years before it.
      </p>
    </div>
  );
}
