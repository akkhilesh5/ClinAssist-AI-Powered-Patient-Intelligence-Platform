import styles from "../Settings.module.css";

export default function HospitalForm({ hospital, setHospital }) {
  const handleChange = (field, value) => {
    setHospital((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className={styles.formGrid}>
      <div className={styles.formGroup}>
        <label className={styles.label}>Hospital / Institute Name</label>
        <input type="text" value={hospital.name} onChange={(e) => handleChange("name", e.target.value)} className={styles.input} />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>OPD Unit / Block</label>
        <input type="text" value={hospital.opdUnit} onChange={(e) => handleChange("opdUnit", e.target.value)} className={styles.input} />
      </div>

      <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
        <label className={styles.label}>Hospital Address (For Prescription Header)</label>
        <input type="text" value={hospital.address} onChange={(e) => handleChange("address", e.target.value)} className={styles.input} />
      </div>
    </div>
  );
}