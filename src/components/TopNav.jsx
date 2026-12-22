import { Bell, User, Calendar } from "lucide-react";

export default function TopNav() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-white border-b border-stone-200 px-6 py-4">
      <div className="flex items-center justify-end">
        <div>
          <h2 className="text-2xl font-bold text-stone-800">Agricultural Planning Dashboard</h2>
          <div className="flex items-center gap-2 mt-1 text-stone-500 justify-end">
            <p className="text-sm">{currentDate}</p>
            <Calendar className="w-4 h-4" />
          </div>
        </div>
        
      </div>
    </header>
  );
}
