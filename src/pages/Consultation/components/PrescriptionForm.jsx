import styles from "../Consultation.module.css";

export default function PrescriptionForm({
  prescription,
  setPrescription,
  confidenceScore,
  isApproved,
  handleApproveAndSave,
  handlePrint
}) {
  const handleChange = (field, value) => {
    setPrescription(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <h3 className={styles.cardTitle}>📋 AI Generated Prescription</h3>
          {confidenceScore && (
            <span className={styles.confidenceBadge}>🎯 {confidenceScore} Match</span>
          )}
        </div>
        <button onClick={handlePrint} className={styles.printBtn}>
          🖨️ Print / Save PDF
        </button>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.fieldLabel}>Chief Complaints / Symptoms</label>
        <input
          type="text"
          value={prescription.symptoms}
          onChange={(e) => handleChange("symptoms", e.target.value)}
          placeholder="e.g. Fever, Cough, Headache"
          className={styles.input}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.fieldLabel}>Diagnosis</label>
        <input
          type="text"
          value={prescription.diagnosis}
          onChange={(e) => handleChange("diagnosis", e.target.value)}
          placeholder="e.g. Viral Fever"
          className={styles.input}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.fieldLabel}>Medications (Rx)</label>
        <textarea
          value={prescription.medicines}
          onChange={(e) => handleChange("medicines", e.target.value)}
          placeholder="1. Medicine Name — Dosage — Duration"
          className={styles.textarea}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.fieldLabel}>Doctor's Advice & Instructions</label>
        <input
          type="text"
          value={prescription.advice}
          onChange={(e) => handleChange("advice", e.target.value)}
          placeholder="e.g. Rest, Drink warm fluid"
          className={styles.input}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.fieldLabel}>Follow-up</label>
        <input
          type="text"
          value={prescription.followUp}
          onChange={(e) => handleChange("followUp", e.target.value)}
          placeholder="e.g. After 5 days"
          className={styles.input}
        />
      </div>

      <button
        onClick={handleApproveAndSave}
        className={`${styles.approveBtn} ${isApproved ? styles.approveBtnApproved : styles.approveBtnPending}`}
      >
        {isApproved ? "✅ Prescription Approved & Saved" : "👍 Approve & Save Prescription"}
      </button>
    </div>
  );
}