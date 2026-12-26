// src/pages/Patients/components/PatientsToolbar.jsx
import { Search } from "lucide-react";

export default function PatientsToolbar({ searchTerm, setSearchTerm, activeTab, setActiveTab }) {
  const tabs = ["All", "Waiting", "In Progress", "Completed"];

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      
      {/* Modern Search Input with inside Icon */}
      <div className="relative w-full md:w-80">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by Name, UHID, or Phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-shadow text-sm text-slate-700 placeholder-slate-400"
        />
      </div>

      {/* Modern Toggle Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-lg w-full md:w-auto overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 md:flex-none px-4 py-1.5 text-sm font-semibold rounded-md transition-all duration-200 ${
              activeTab === tab 
                ? "bg-white shadow-sm text-brand-600" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
    </div>
  );
}