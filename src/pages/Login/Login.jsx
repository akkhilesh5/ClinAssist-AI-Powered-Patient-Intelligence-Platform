// src/pages/Login/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import styles from "./Auth.module.css";
import logo from "../../assets/ClinAssistLogo.png";

export default function Login() {
  const navigate = useNavigate();

  const [doctorId, setDoctorId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    
    // Validation
    const newErrors = {};
    if (!doctorId.trim()) newErrors.doctorId = "Doctor ID is required";
    if (!password.trim()) newErrors.password = "Password is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      // Simulated API Call
      // const response = await fetch("http://localhost:8000/api/login", ...);
      
      setTimeout(() => {
        localStorage.setItem("token", "mock-jwt-token-12345");
        navigate("/dashboard");
      }, 1000);
      
    } catch (err) {
      setApiError(err.message || "Failed to fetch");
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img src={logo} alt="AIIMS Logo" className={styles.logo} />
        <h1 className={styles.title}>AIIMS Raipur</h1>
        <p className={styles.subtitle}>AI Voice Based E-Prescription System</p>

        {apiError && <div className={styles.apiError}>{apiError}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Doctor ID</label>
            <input
              type="text"
              placeholder="Enter Doctor ID"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className={styles.input}
            />
            {errors.doctorId && <span className={styles.errorText}>{errors.doctorId}</span>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Password</label>
            <div className={styles.inputWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
              />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <span className={styles.errorText}>{errors.password}</span>}
          </div>

          <div className={styles.optionsRow}>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
              Remember me
            </label>
            <Link to="/forgot-password" className={styles.link}>Forgot password?</Link>
          </div>

          <button type="submit" className={styles.primaryBtn} disabled={loading}>
            {loading ? "Authenticating..." : "Login"}
          </button>

          <button type="button" onClick={() => navigate("/dashboard")} className={styles.bypassBtn}>
            ⚡ Dev Bypass to Dashboard
          </button>
          
        </form>
      </div>
    </div>
  );
}