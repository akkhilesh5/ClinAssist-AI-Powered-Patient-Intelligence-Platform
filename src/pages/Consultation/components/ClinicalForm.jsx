// src/pages/Consultation/components/ClinicalForm.jsx
export default function ClinicalForm({ formData, activeField, handleManualEdit }) {
  
  // Helper to visually highlight the box the AI is currently typing into
  const getFieldStyle = (fieldName) => {
    const isActive = activeField === fieldName;
    const baseStyle = "w-full rounded-lg border p-3 text-sm transition-all duration-200 outline-none ";
    return isActive 
      ? baseStyle + "border-brand-500 ring-4 ring-brand-50 bg-brand-50/30 shadow-sm" 
      : baseStyle + "border-slate-200 bg-white focus:border-brand-400 focus:ring-2 focus:ring-brand-50";
  };

  const getLabelStyle = (fieldName) => {
    return `text-xs font-bold mb-1.5 block uppercase tracking-wider transition-colors ${
      activeField === fieldName ? "text-brand-600" : "text-slate-600"
    }`;
  };

  return (
    <div className="flex-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-5">
      <h2 className="text-lg font-bold text-brand-900 border-b border-slate-100 pb-3 mb-2">
        CLINICAL RECORD
      </h2>

      {/* Top Row: Demographics & Vitals */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <label className={getLabelStyle("name")}>Patient Name</label>
          <input type="text" value={formData.name} onChange={(e) => handleManualEdit("name", e.target.value)} className={getFieldStyle("name")} placeholder="Listening for name..." />
        </div>
        <div>
          <label className={getLabelStyle("age")}>Age/Sex</label>
          <input type="text" value={formData.age} onChange={(e) => handleManualEdit("age", e.target.value)} className={getFieldStyle("age")} placeholder="e.g. 45/M" />
        </div>
        <div>
          <label className={getLabelStyle("vitals")}>Vitals</label>
          <input type="text" value={formData.vitals} onChange={(e) => handleManualEdit("vitals", e.target.value)} className={getFieldStyle("vitals")} placeholder="BP, Temp, etc." />
        </div>
      </div>

      {/* Symptoms Row */}
      <div>
        <label className={getLabelStyle("symptoms")}>Symptoms (Chief Complaints)</label>
        <textarea rows="3" value={formData.symptoms} onChange={(e) => handleManualEdit("symptoms", e.target.value)} className={getFieldStyle("symptoms")} placeholder="State the symptoms..." />
      </div>

      {/* Diagnosis Row */}
      <div>
        <label className={getLabelStyle("diagnosis")}>Diagnosis</label>
        <input type="text" value={formData.diagnosis} onChange={(e) => handleManualEdit("diagnosis", e.target.value)} className={getFieldStyle("diagnosis")} placeholder="State the diagnosis..." />
      </div>

      {/* Bottom Split: Meds vs Labs/Advice */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
        {/* Medications takes up full height of left column */}
        <div className="flex flex-col">
          <label className={getLabelStyle("medications")}>Medications (Rx)</label>
          <textarea rows="8" value={formData.medications} onChange={(e) => handleManualEdit("medications", e.target.value)} className={`${getFieldStyle("medications")} flex-1 font-mono text-sm`} placeholder="1. Medicine Name - Dosage - Duration..." />
        </div>
        
        {/* Labs and Advice stack on the right column */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col flex-1">
            <label className={getLabelStyle("labs")}>Labs / Investigations</label>
            <textarea rows="3" value={formData.labs} onChange={(e) => handleManualEdit("labs", e.target.value)} className={`${getFieldStyle("labs")} flex-1`} placeholder="Required tests..." />
          </div>
          <div className="flex flex-col flex-1">
            <label className={getLabelStyle("advice")}>Advice & Follow-up</label>
            <textarea rows="3" value={formData.advice} onChange={(e) => handleManualEdit("advice", e.target.value)} className={`${getFieldStyle("advice")} flex-1`} placeholder="Rest, diet, next visit..." />
          </div>
        </div>
      </div>

    </div>
  );
}