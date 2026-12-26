import styles from "../Reports.module.css";

export default function TopDiagnosesList({ diagnoses }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>🩺 Top Diagnoses</h3>
      <p className={styles.cardSub}>Most frequent clinical conditions recorded</p>

      <div className={styles.diagnosisList}>
        {diagnoses?.map((item, index) => (
          <div key={index} className={styles.diagnosisItem}>
            <div className={styles.diagHeader}>
              <span className={styles.diagName}>{item.condition}</span>
              <span className={styles.diagCount}>{item.count} cases ({item.percentage})</span>
            </div>
            <div className={styles.progressTrack}>
              <div className={styles.progressBar} style={{ width: item.percentage }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}