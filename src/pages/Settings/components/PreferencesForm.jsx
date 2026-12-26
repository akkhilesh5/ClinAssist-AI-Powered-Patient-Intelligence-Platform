import styles from "../Settings.module.css";

export default function PreferencesForm({ theme, setTheme, autoRecord, setAutoRecord }) {
  return (
    <div className={styles.formGroupCol}>
      <div className={styles.formGroup}>
        <label className={styles.label}>Application Theme</label>
        <select value={theme} onChange={(e) => setTheme(e.target.value)} className={styles.input}>
          <option value="light">Light Mode (Default)</option>
          <option value="dark">Dark Mode</option>
          <option value="system">System Preference</option>
        </select>
      </div>

      <div className={styles.checkboxGroup}>
        <input 
          type="checkbox" 
          id="autoRecord" 
          checked={autoRecord} 
          onChange={(e) => setAutoRecord(e.target.checked)} 
          className={styles.checkbox} 
        />
        <label htmlFor="autoRecord" className={styles.checkboxLabel}>
          Auto-enable microphone upon entering Consultation page
        </label>
      </div>
    </div>
  );
}