// src/pages/Patients/PatientDetails.jsx
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Activity, FileText, Pill, Clock } from "lucide-react";
import { mockPatientDetails } from "../../constants/index";

// Components
import PatientBanner from "./components/PatientBanner";
import PatientTabContent from "./components/PatientTabContent";

export default function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("vitals");

  const patient = { ...mockPatientDetails, id: id || mockPatientDetails.id };

  const tabs = [
    { key: "vitals", label: "Vitals", icon: Activity },
    { key: "history", label: "Medical History", icon: Clock },
    { key: "reports", label: "Lab Reports", icon: FileText },
    { key: "prescriptions", label: "Prescriptions", icon: Pill },
  ];

  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto">
      <PatientBanner 
        patient={patient} 
        onBack={() => navigate("/patients")} 
        onStartConsultation={() => navigate("/consultation", { state: { patient } })} 
      />

      <div className="flex flex-col gap-6">
        {/* Navigation Tabs */}
        <nav className="flex gap-2 border-b border-slate-200 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            const Icon = tab.icon;
            
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  isActive 
                    ? "border-brand-600 text-brand-600" 
                    : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Tab Content Area */}
        <PatientTabContent activeTab={activeTab} patient={patient} />
      </div>
    </div>
  );
}