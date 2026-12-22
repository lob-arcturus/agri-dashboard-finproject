import { LayoutDashboard, TrendingUpDown, Droplets, CloudFog, AlertTriangle, Info, Wheat  } from "lucide-react";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Predictions", icon: TrendingUpDown },
  { name: "Climate", icon: CloudFog },
  { name: "Risks", icon: AlertTriangle },
  { name: "About", icon: Info },
];

export default function Sidebar({ activeNav, setActiveNav }) {
  return (
    <aside className="w-64 bg-gold text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gold-dark">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gold-dark/50 rounded-lg flex items-center justify-center">
            <Wheat className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-semibold text-lg text-ink">AGRORA</h1>
            <p className="text-xs text-ink">Smart Farming</p>
          </div>
        </div>
      </div>

      {/* Navigation buttons, built from the navItems list above */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.name;
            return (
              <li key={item.name}>
                <button
                  onClick={() => setActiveNav(item.name)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive ? "bg-gold-dark/20 text-white shadow-lg" : "text-ink hover:bg-gold-dark/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Status box at the bottom */}
      <div className="p-4 border-t border-green-800">
        <div className="bg-green-800/50 rounded-lg p-4">
          <p className="text-xs text-green-300 mb-1">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium">All Systems Online</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
