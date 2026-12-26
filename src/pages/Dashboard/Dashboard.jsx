// src/pages/Dashboard/Dashboard.jsx
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react"; // Modern Icon

// Data
import { dashboardTable, recentActivities, todayPatients } from "../../constants/index";

// Sub-components
import StatCard from "./components/StatCard";
import PatientQueueTable from "./components/PatientQueueTable";
import ChartWidget from "./components/ChartWidget";
import ActivityTimeline from "./components/ActivityTimeline";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleStartConsultation = (patient) => {
    navigate("/consultation", { state: { patient } });
  };

  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Welcome, Dr. Sharma
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            AIIMS Raipur • Outpatient Department (OPD)
          </p>
        </div>
        
        {/* Our new global unified primary button! */}
        <button 
          onClick={() => navigate("/consultation")} 
          className="btn-primary w-full md:w-auto"
        >
          <Plus size={18} strokeWidth={2.5} />
          New Consultation
        </button>
      </header>

      {/* Stats Grid: Stacks on mobile, 4 columns on large screens */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="Today's Patients" count="24" type="primary" />
        <StatCard title="Completed Prescriptions" count="16" type="success" />
        <StatCard title="Pending Queue" count="8" type="warning" />
        <StatCard title="AI Prediction Match" count="96.4%" type="ai" />
      </section>

      {/* Main Grid Area */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Takes up 2/3 of the screen on desktop) */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <PatientQueueTable 
            headers={dashboardTable} 
            patients={todayPatients} 
            onStartConsultation={handleStartConsultation} 
          />
          <ChartWidget />
        </div>

        {/* Right Column (Takes up 1/3 of the screen on desktop) */}
        <div className="lg:col-span-1">
          <ActivityTimeline activities={recentActivities} />
        </div>
        
      </section>
    </div>
  );
}