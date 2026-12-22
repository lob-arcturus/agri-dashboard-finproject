import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopNav from "./components/TopNav";
import Overview from "./components/overview/dataOverview";

export default function App() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <div className="size-full flex bg-mint">
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-[1600px] mx-auto space-y-6">
            {activeNav === "Dashboard" ? (
              <Overview />
            ) : (
              // The other sidebar pages are not built yet
              <div className="bg-white rounded-xl p-8 shadow-sm border border-forest/20 text-ink/60">
                The "{activeNav}" page is not built yet.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
