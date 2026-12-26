import styles from "../Settings.module.css";

export default function ProfileForm({ profile, setProfile }) {
  const handleChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className={styles.formGrid}>
      <div className={styles.formGroup}>
        <label className={styles.label}>Full Name</label>
        <input type="text" value={profile.name} onChange={(e) => handleChange("name", e.target.value)} className={styles.input} />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Doctor ID / Registration Number</label>
        <input type="text" value={profile.doctorId} onChange={(e) => handleChange("doctorId", e.target.value)} className={styles.input} disabled title="Contact Admin to change ID" />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Department</label>
        <input type="text" value={profile.department} onChange={(e) => handleChange("department", e.target.value)} className={styles.input} />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Official Email</label>
        <input type="email" value={profile.email} onChange={(e) => handleChange("email", e.target.value)} className={styles.input} />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Phone Number</label>
        <input type="text" value={profile.phone} onChange={(e) => handleChange("phone", e.target.value)} className={styles.input} />
      </div>
    </div>
  );
}