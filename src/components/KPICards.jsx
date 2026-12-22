import { Thermometer, Droplets, Sprout, Power } from "lucide-react";

// Small helpers that turn a number into a label and a text color
function getTemperatureStatus(temp) {
  if (temp > 30) return { status: "High", color: "text-orange-600" };
  if (temp < 20) return { status: "Low", color: "text-blue-600" };
  return { status: "Normal", color: "text-green-600" };
}

function getMoistureStatus(moisture) {
  if (moisture < 50) return { status: "Low", color: "text-red-600" };
  if (moisture > 75) return { status: "High", color: "text-blue-600" };
  return { status: "Optimal", color: "text-green-600" };
}

function getHealthStatus(health) {
  if (health > 90) return { status: "Excellent", color: "text-green-600" };
  if (health > 75) return { status: "Good", color: "text-lime-600" };
  return { status: "Fair", color: "text-yellow-600" };
}

export default function KPICards({ temperature, soilMoisture, cropHealth, irrigationStatus }) {
  const tempStatus = getTemperatureStatus(temperature);
  const moistureStatus = getMoistureStatus(soilMoisture);
  const healthStatus = getHealthStatus(cropHealth);

  // One object per card; the JSX below draws a card for each
  const kpiData = [
    {
      title: "Temperature",
      value: `${temperature.toFixed(1)}°C`,
      status: tempStatus.status,
      statusColor: tempStatus.color,
      bgColor: "bg-gradient-to-br from-orange-50 to-orange-100",
      icon: Thermometer,
      iconColor: "text-orange-600",
      change: "Real-time",
    },
    {
      title: "Soil Moisture",
      value: `${soilMoisture.toFixed(0)}%`,
      status: moistureStatus.status,
      statusColor: moistureStatus.color,
      bgColor: "bg-gradient-to-br from-blue-50 to-blue-100",
      icon: Droplets,
      iconColor: "text-blue-600",
      change: irrigationStatus ? "↑ Irrigating" : "↓ Decreasing",
    },
    {
      title: "Crop Health",
      value: `${cropHealth.toFixed(0)}%`,
      status: healthStatus.status,
      statusColor: healthStatus.color,
      bgColor: "bg-gradient-to-br from-green-50 to-green-100",
      icon: Sprout,
      iconColor: "text-green-600",
      change: "Live",
    },
    {
      title: "Irrigation Status",
      value: irrigationStatus ? "Active" : "Stopped",
      status: irrigationStatus ? "Running" : "Idle",
      statusColor: irrigationStatus ? "text-blue-600" : "text-stone-500",
      bgColor: "bg-gradient-to-br from-cyan-50 to-cyan-100",
      icon: Power,
      iconColor: "text-cyan-600",
      change: irrigationStatus ? "2 zones active" : "Click to start",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {kpiData.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <div
            key={kpi.title}
            className={`${kpi.bgColor} rounded-xl p-6 shadow-sm border border-stone-200/50 hover:shadow-md transition-all`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-stone-600 mb-1">{kpi.title}</p>
                <h3 className="text-3xl font-bold text-stone-800">{kpi.value}</h3>
              </div>
              <div className={`w-12 h-12 ${kpi.bgColor} rounded-lg flex items-center justify-center ring-2 ring-white`}>
                <Icon className={`w-6 h-6 ${kpi.iconColor}`} />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className={`text-sm font-semibold ${kpi.statusColor}`}>{kpi.status}</span>
              <span className="text-xs text-stone-500">{kpi.change}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
