// src/pages/History/components/HistoryTable.jsx
import styles from "../History.module.css";

export default function HistoryTable({ headers, records }) {
  return (
    <div className={styles.card}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.tableHeaderRow}>
            {headers?.map((item) => (
              <th key={item} className={styles.th}>{item}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {records?.length > 0 ? (
            records.map((row) => (
              <tr key={row.id} className={styles.tr}>
                <td className={styles.td}><strong>{row.id}</strong></td>
                <td className={styles.td}>{row.date}</td>
                <td className={styles.td}>{row.uhid}</td>
                <td className={styles.td}>{row.patientName}</td>
                <td className={styles.td}>{row.diagnosis}</td>
                <td className={styles.td}>
                  <button onClick={() => window.print()} className={styles.printBtn}>
                    🖨️ Re-Print PDF
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={headers?.length || 6} className={styles.emptyState}>
                No matching records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}