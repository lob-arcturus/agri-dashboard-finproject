import { Power, Droplets } from "lucide-react";

const cropTypes = ["Wheat", "Corn", "Rice", "Vegetables", "Cotton", "Soybeans"];

export default function ControlPanel({ irrigationStatus, setIrrigationStatus, selectedCrop, setSelectedCrop }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
      <h3 className="text-lg font-semibold text-stone-800 mb-4">System Controls</h3>

      <div className="space-y-6">
        {/* On/off toggle: clicking flips irrigationStatus between true and false */}
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-3">Irrigation Control</label>
          <button
            onClick={() => setIrrigationStatus(!irrigationStatus)}
            className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
              irrigationStatus
                ? "bg-green-50 border-green-500 hover:bg-green-100"
                : "bg-stone-50 border-stone-300 hover:bg-stone-100"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  irrigationStatus ? "bg-green-500" : "bg-stone-400"
                }`}
              >
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-stone-800">
                  {irrigationStatus ? "Irrigation Active" : "Irrigation Stopped"}
                </p>
                <p className="text-xs text-stone-500">
                  {irrigationStatus ? "Running in zones 3 & 4" : "Click to start"}
                </p>
              </div>
            </div>
            <Power className={`w-5 h-5 ${irrigationStatus ? "text-green-600" : "text-stone-400"}`} />
          </button>
        </div>

        {/* Crop picker: a grid of buttons, the selected one turns green */}
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-3">Select Crop Type</label>
          <div className="grid grid-cols-2 gap-2">
            {cropTypes.map((crop) => (
              <button
                key={crop}
                onClick={() => setSelectedCrop(crop)}
                className={`px-4 py-3 rounded-lg border-2 font-medium transition-all transform hover:scale-105 ${
                  selectedCrop === crop
                    ? "bg-green-600 border-green-600 text-white shadow-lg scale-105"
                    : "bg-white border-stone-200 text-stone-700 hover:border-green-300 hover:shadow-md"
                }`}
              >
                {crop}
              </button>
            ))}
          </div>
          {selectedCrop && (
            <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                ✓ Now monitoring <span className="font-semibold">{selectedCrop}</span>
              </p>
            </div>
          )}
        </div>

        {/* Summary rows */}
        <div className="pt-4 border-t border-stone-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-stone-700">Active Crop</span>
            <span className="text-sm font-semibold text-green-700">{selectedCrop}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-stone-700">Status</span>
            <span className={`text-sm font-semibold ${irrigationStatus ? "text-green-600" : "text-stone-500"}`}>
              {irrigationStatus ? "Watering" : "Idle"}
            </span>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg">
          Apply Settings
        </button>
      </div>
    </div>
  );
}
