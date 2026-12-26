import styles from "../Consultation.module.css";

export default function VoiceRecorder({
  isRecording,
  transcript,
  setTranscript,
  toggleRecording,
  handleGeneratePrescription,
  isGenerating,
  handleClear
}) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>🎙️ Live Voice Recorder</h3>
        <span className={styles.statusText} style={{ color: isRecording ? "#ef4444" : "#64748b" }}>
          {isRecording ? "🔴 Recording in progress..." : "⚪ Ready"}
        </span>
      </div>

      <div className={styles.recorderControls}>
        <button
          onClick={toggleRecording}
          className={`${styles.recordBtn} ${isRecording ? styles.recordBtnActive : styles.recordBtnInactive}`}
        >
          {isRecording ? "Stop Recording ⏹️" : "Start Recording 🎙️"}
        </button>
        <button onClick={handleClear} className={styles.clearBtn}>
          Clear
        </button>
      </div>

      <label className={styles.fieldLabel}>Live Audio Transcript / Consultation Notes:</label>
      <textarea
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        placeholder="Click 'Start Recording' and talk with the patient, or type raw notes here..."
        className={styles.transcriptBox}
      />

      <button onClick={handleGeneratePrescription} disabled={isGenerating} className={styles.aiGenerateBtn}>
        {isGenerating ? "⚡ Generating Structured Prescription..." : "✨ Extract AI Prescription"}
      </button>
    </div>
  );
}