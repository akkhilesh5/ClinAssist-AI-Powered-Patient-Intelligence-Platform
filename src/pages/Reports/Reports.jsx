// src/pages/Reports/Reports.jsx
import { useState } from "react";
import styles from "./Reports.module.css";

// Data Constants
import { reportsStatsData, topDiagnosesData } from "../../constants/index";

// Sub-components
import ReportsHeader from "./components/ReportsHeader";
import ReportsStatsGrid from "./components/ReportsStatsGrid";
import ConsultationTrend from "./components/ConsultationTrend";
import TopDiagnosesList from "./components/TopDiagnosesList";

export default function Reports() {
  const [dateRange, setDateRange] = useState("This Month");

  const handleExport = (type) => {
    alert(`Exporting ${dateRange} analytics report as ${type.toUpperCase()}...`);
  };

  return (
    <div className={styles.container}>
      {/* Header with Filters & Actions */}
      <ReportsHeader 
        dateRange={dateRange} 
        setDateRange={setDateRange} 
        onExport={handleExport} 
      />

      {/* Analytics Summary Cards */}
      <ReportsStatsGrid stats={reportsStatsData} />

      {/* Visual Data Section */}
      <div className={styles.grid}>
        <ConsultationTrend dateRange={dateRange} />
        <TopDiagnosesList diagnoses={topDiagnosesData} />
      </div>
    </div>
  );
}