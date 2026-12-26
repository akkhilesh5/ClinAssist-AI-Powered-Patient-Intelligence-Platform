import styles from "../Reports.module.css";

export default function ReportsHeader({ dateRange, setDateRange, onExport }) {
  return (
    <div className={styles.header}>
      <div>
        <h1 className={styles.title}>Analytics & Reports</h1>
        <p className={styles.subtitle}>AIIMS Raipur OPD Performance & AI Prescription Metrics</p>
      </div>

      <div className={styles.actions}>
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className={styles.select}
        >
          <option>Today</option>
          <option>This Week</option>
          <option>This Month</option>
          <option>Last 3 Months</option>
        </select>

        <button onClick={() => onExport("pdf")} className={`${styles.exportBtn} ${styles.btnPdf}`}>
          📥 Export PDF
        </button>
        <button onClick={() => onExport("csv")} className={`${styles.exportBtn} ${styles.btnCsv}`}>
          📊 Export CSV
        </button>
      </div>
    </div>
  );
}