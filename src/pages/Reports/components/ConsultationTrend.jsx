import styles from "../Reports.module.css";

export default function ConsultationTrend({ dateRange }) {
  const weeklyData = [
    { day: "Mon", height: "60%" },
    { day: "Tue", height: "80%" },
    { day: "Wed", height: "75%" },
    { day: "Thu", height: "90%" },
    { day: "Fri", height: "95%" },
    { day: "Sat", height: "40%" },
  ];

  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>📈 Consultation Trend ({dateRange})</h3>
      <p className={styles.cardSub}>Comparison between manual & AI voice-assisted prescriptions</p>
      
      <div className={styles.chartBox}>
        {weeklyData.map((item) => (
          <div key={item.day} className={styles.barGroup}>
            <div className={styles.bar} style={{ height: item.height }}></div>
            <span className={styles.barLabel}>{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

