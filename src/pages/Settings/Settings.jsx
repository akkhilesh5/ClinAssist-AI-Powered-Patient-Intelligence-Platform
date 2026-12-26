// src/pages/Settings/Settings.jsx
import { useState } from "react";
import styles from "./Settings.module.css";
import { initialProfileSettings, initialHospitalSettings } from "../../constants/index";

// Components
import ProfileForm from "./components/ProfileForm";
import HospitalForm from "./components/HospitalForm";
import PreferencesForm from "./components/PreferencesForm";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  // State Management
  const [profile, setProfile] = useState(initialProfileSettings);
  const [hospital, setHospital] = useState(initialHospitalSettings);
  const [theme, setTheme] = useState("light");
  const [autoRecord, setAutoRecord] = useState(true);
  
  const [saveSuccess, setSaveSuccess] = useState(false);

  const tabs = [
    { key: "profile", label: "👤 Doctor Profile" },
    { key: "hospital", label: "🏥 Hospital Details" },
    { key: "preferences", label: "⚙️ System Preferences" },
  ];

  const handleSave = (e) => {
    e.preventDefault();
    // Here you would normally trigger an API call to save data
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>System Settings</h1>
          <p className={styles.subtitle}>Manage doctor profile, hospital details, and AI preferences</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className={styles.tabsContainer}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`${styles.tabBtn} ${activeTab === tab.key ? styles.tabActive : styles.tabInactive}`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Success Notification */}
      {saveSuccess && (
        <div className={styles.successBanner}>
          ✅ Settings saved successfully!
        </div>
      )}

      {/* Settings Form Card */}
      <div className={styles.card}>
        <form onSubmit={handleSave}>
          
          {activeTab === "profile" && (
            <ProfileForm profile={profile} setProfile={setProfile} />
          )}

          {activeTab === "hospital" && (
            <HospitalForm hospital={hospital} setHospital={setHospital} />
          )}

          {activeTab === "preferences" && (
            <PreferencesForm 
              theme={theme} setTheme={setTheme} 
              autoRecord={autoRecord} setAutoRecord={setAutoRecord} 
            />
          )}

          {/* Form Actions */}
          <footer className={styles.formFooter}>
            <button type="submit" className={styles.saveBtn}>
              💾 Save Settings
            </button>
          </footer>

        </form>
      </div>
    </div>
  );
}