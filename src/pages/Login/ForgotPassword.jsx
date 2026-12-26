// src/pages/Login/ForgotPassword.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Auth.module.css";
import logo from "../../assets/ClinAssistLogo.png";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your registered email or Doctor ID");
      return;
    }
    setError("");
    setIsSubmitted(true);
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img src={logo} alt="AIIMS Logo" className={styles.logo} />
        
        {!isSubmitted ? (
          <>
            <h1 className={styles.title}>AIIMS Raipur</h1>
            <p className={styles.subtitle}>Reset Your Password</p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Registered Email / Doctor ID</label>
                <input
                  type="text"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.input}
                />
                {error && <span className={styles.errorText}>{error}</span>}
              </div>

              <button type="submit" className={styles.primaryBtn}>
                Send Reset Link
              </button>

              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <Link to="/login" className={styles.link}>← Back to Login</Link>
              </div>
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center" }}>
            <div className={styles.successIcon}>📩</div>
            <h3 className={styles.successTitle}>Link Sent!</h3>
            <p className={styles.successText}>
              A password reset link has been shared to your registered email address:
              <span className={styles.emailHighlight}>{email}</span>
              Please check your inbox (and spam folder) to reset your password.
            </p>
            <Link to="/login" className={styles.primaryBtn} style={{ display: "inline-block", boxSizing: "border-box" }}>
              Back to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}