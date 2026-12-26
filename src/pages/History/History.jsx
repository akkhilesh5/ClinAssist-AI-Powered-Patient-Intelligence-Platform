// src/pages/History/History.jsx
import { useState } from "react";
// Make sure you spelled this 'historyTable' inside your src/constants/index.js file!
import { historyRecords, historyTable } from "../../constants/index";
import styles from "./History.module.css";

// Sub-components
import HistoryTable from "./components/HistoryTable";

function History() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter records based on search input
  const filteredRecords = historyRecords?.filter(
    (item) =>
      item.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.uhid.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.container}>
      {/* Header and Search */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Consultation History</h1>
          <p className={styles.subtitle}>View and manage past AI-generated e-prescriptions</p>
        </div>
        <input
          type="text"
          placeholder="🔍 Search by Prescription ID, UHID, or Name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Table Component */}
      <HistoryTable 
        headers={historyTable} 
        records={filteredRecords} 
      />
    </div>
  );
}

export default History;