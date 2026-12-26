// src/pages/Patients/Patients.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Data
import { allPatientsList, patientsTableHeaders } from "../../constants/index";

// Components
import PatientsToolbar from "./components/PatientsToolbar";
import PatientsTable from "./components/PatientsTable";

export default function Patients() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  // Filter patients
  const filteredPatients = allPatientsList.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm);
    const matchesTab = activeTab === "All" || p.status === activeTab;
    return matchesSearch && matchesTab;
  });

  // Handlers
  const handleStartConsultation = (patient) => {
    navigate("/consultation", { state: { patient } });
  };

  const handleViewProfile = (patientId) => {
    navigate(`/patients/${patientId}`);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto">
      {/* Page Header */}
      <header>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">OPD Patient Queue</h1>
        <p className="text-sm text-slate-500 mt-1 font-medium">Select a patient to start AI voice consultation</p>
      </header>

      {/* Toolbar (Search & Tabs) */}
      <PatientsToolbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Table Component */}
      <PatientsTable 
        headers={patientsTableHeaders}
        patients={filteredPatients}
        onStartConsultation={handleStartConsultation}
        onViewProfile={handleViewProfile}
      />
    </div>
  );
}