import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopNav from "./components/TopNav";
import Overview from "./components/overview/dataOverview";
import PredictionsPage from "./components/predictions/PredictionsPage";
import ClimatePage from "./components/climate/ClimatePage";
import RisksPage from "./components/risks/RisksPage";
import AboutPage from "./components/about/AboutPage";

// Which component to show for each sidebar item
const PAGES = {
  Dashboard: Overview,
  Predictions: PredictionsPage,
  Climate: ClimatePage,
  Risks: RisksPage,
  About: AboutPage,
};

export default function App() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const Page = PAGES[activeNav];

  return (
    <div className="size-full flex bg-mint">
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-[1600px] mx-auto space-y-6">
            {Page ? (
              <Page />
            ) : (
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
