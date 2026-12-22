import { useState } from "react";
import CropYearPicker from "./CropYearPicker";
import PredictionCard from "./PredictionCard";
import ClimatePanel from "./ClimatePanel";
import HistoryChart from "./HistoryChart";

export default function Overview() {
  // The two choices the whole page reacts to
  const [crop, setCrop] = useState("Rice, paddy");
  const [year, setYear] = useState(2010);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <PredictionCard crop={crop} year={year} />
        </div>
        <CropYearPicker crop={crop} setCrop={setCrop} year={year} setYear={setYear} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <HistoryChart crop={crop} year={year} />
        </div>
        <ClimatePanel year={year} />
      </div>
    </div>
  );
}
