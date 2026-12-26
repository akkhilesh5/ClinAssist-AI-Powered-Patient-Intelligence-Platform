import styles from "../Reports.module.css";

export default function ReportsStatsGrid({ stats }) {
  const getColorClass = (type) => {
    if (type === "teal") return styles.countTeal;
    if (type === "success") return styles.countSuccess;
    if (type === "purple") return styles.countPurple;
    return styles.countPrimary;
  };

  return (
    <div className={styles.statsGrid}>
      {stats?.map((s, idx) => (
        <div key={idx} className={styles.statCard}>
          <span className={styles.statTitle}>{s.title}</span>
          <div className={styles.statValRow}>
            <span className={`${styles.statCount} ${getColorClass(s.type)}`}>{s.count}</span>
            <span className={styles.badge}>{s.change}</span>
          </div>
        </div>
      ))}
    </div>
  );
}