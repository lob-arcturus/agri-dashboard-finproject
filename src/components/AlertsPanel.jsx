import { Droplets, Thermometer, Wind, CheckCircle } from "lucide-react";

// Alerts that are always shown
const staticAlerts = [
  {
    id: 3,
    icon: Wind,
    title: "Weather Update",
    message: "Strong winds expected tomorrow afternoon",
    time: "1 hour ago",
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
  },
  {
    id: 4,
    icon: CheckCircle,
    title: "Irrigation Completed",
    message: "Zone 4 irrigation cycle finished successfully",
    time: "2 hours ago",
    color: "bg-green-50 border-green-200",
    iconColor: "text-green-600",
  },
];

export default function AlertsPanel({ temperature, soilMoisture }) {
  // Build the list fresh on every render: extra alerts appear at the top when a value crosses a limit
  const alerts = [...staticAlerts];

  if (soilMoisture < 50) {
    alerts.unshift({
      id: 1,
      icon: Droplets,
      title: "Low Soil Moisture",
      message: `Current moisture level at ${soilMoisture.toFixed(0)}% - below optimal`,
      time: "Just now",
      color: "bg-orange-50 border-orange-200",
      iconColor: "text-orange-600",
    });
  }

  if (temperature > 30) {
    alerts.unshift({
      id: 2,
      icon: Thermometer,
      title: "High Temperature Alert",
      message: `Field temperature at ${temperature.toFixed(1)}°C - above normal`,
      time: "Just now",
      color: "bg-red-50 border-red-200",
      iconColor: "text-red-600",
    });
  }

  const activeAlerts = alerts.filter((a) => a.time === "Just now").length;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-stone-800">Recent Alerts</h3>
        {activeAlerts > 0 && (
          <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
            {activeAlerts} Active
          </span>
        )}
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div key={alert.id} className={`${alert.color} border rounded-lg p-4 hover:shadow-sm transition-shadow`}>
              <div className="flex gap-3">
                <div className={`flex-shrink-0 w-10 h-10 ${alert.color} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${alert.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-stone-800 text-sm">{alert.title}</h4>
                    <span className="text-xs text-stone-500 whitespace-nowrap">{alert.time}</span>
                  </div>
                  <p className="text-sm text-stone-600 mt-1">{alert.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button className="w-full mt-4 py-2 text-sm font-medium text-green-700 hover:bg-green-50 rounded-lg transition-colors">
        View All Alerts
      </button>
    </div>
  );
}
