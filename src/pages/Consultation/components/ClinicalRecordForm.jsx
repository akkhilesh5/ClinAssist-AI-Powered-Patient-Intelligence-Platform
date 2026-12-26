// src/pages/Consultation/components/ClinicalRecordForm.jsx
import { useState } from "react";
import { Search } from "lucide-react";

export default function ClinicalRecordForm({ formData, activeField, handleChange, onPatientSelect, patientList }) {
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter patients based on what the doctor types
  const filteredPatients = patientList?.filter((p) =>
    p.name.toLowerCase().includes(formData.name.toLowerCase()) || 
    p.id.toLowerCase().includes(formData.name.toLowerCase())
  ) || [];

  const getFieldClass = (fieldName) => `
    w-full p-3 text-sm text-slate-800 rounded-lg outline-none transition-all duration-300 resize-none
    ${activeField === fieldName 
      ? "bg-white border-2 border-brand-500 ring-4 ring-brand-50 shadow-sm" 
      : "bg-slate-50 border border-slate-200 focus:bg-white focus:border-slate-300"
    }
  `;

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm flex-1">
      
      <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight mb-6 pb-4 border-b border-slate-100">
        Clinical Record
      </h2>

      <div className="flex flex-col gap-5">
        
        {/* Row 1: Demographics & Vitals */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Patient Name with Auto-complete Dropdown */}
          <div className="md:col-span-4 flex flex-col gap-1 relative">
            <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
              Patient Name <Search size={12} className="text-slate-400" />
            </label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={(e) => {
                handleChange("name", e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              // Delay blur so the doctor can actually click the dropdown item
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              className={getFieldClass("name")} 
              placeholder="Search patient..."
            />

            {/* The Dropdown Menu */}
            {showDropdown && filteredPatients.length > 0 && (
              <ul className="absolute top-[100%] left-0 w-full bg-white border border-slate-200 rounded-lg shadow-xl max-h-48 overflow-y-auto z-50 mt-1">
                {filteredPatients.map((p) => (
                  <li
                    key={p.id}
                    onClick={() => {
                      onPatientSelect(p);
                      setShowDropdown(false);
                    }}
                    className="p-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-0 flex justify-between items-center transition-colors"
                  >
                    <span className="font-semibold text-sm text-slate-800">{p.name}</span>
                    <span className="text-xs text-slate-500">{p.id}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Age/Sex</label>
            <input 
              type="text" value={formData.ageSex} onChange={(e) => handleChange("ageSex", e.target.value)}
              className={getFieldClass("ageSex")} 
            />
          </div>

          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Contact</label>
            <input 
              type="text" value={formData.contact} onChange={(e) => handleChange("contact", e.target.value)}
              className={getFieldClass("contact")} 
            />
          </div>

          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Vitals</label>
            <input 
              type="text" value={formData.vitals} onChange={(e) => handleChange("vitals", e.target.value)}
              className={getFieldClass("vitals")} 
              placeholder="e.g. BP: 120/80"
            />
          </div>
        </div>

        {/* Row 2: Symptoms */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-500 uppercase">Symptoms (Chief Complaints)</label>
          <textarea 
            rows="3" value={formData.symptoms} onChange={(e) => handleChange("symptoms", e.target.value)}
            className={getFieldClass("symptoms")} 
          />
        </div>

        {/* Row 3: Diagnosis */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-500 uppercase">Diagnosis</label>
          <input 
            type="text" value={formData.diagnosis} onChange={(e) => handleChange("diagnosis", e.target.value)}
            className={getFieldClass("diagnosis")} 
          />
        </div>

        {/* Row 4: Grid split for Rx and Labs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Medications (Rx)</label>
            <textarea 
              rows="4" value={formData.medications} onChange={(e) => handleChange("medications", e.target.value)}
              className={getFieldClass("medications")} 
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Labs / Investigations</label>
            <textarea 
              rows="4" value={formData.labs} onChange={(e) => handleChange("labs", e.target.value)}
              className={getFieldClass("labs")} 
            />
          </div>
        </div>

        {/* Row 5: Advice */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-500 uppercase">Advice & Follow-up</label>
          <textarea 
            rows="2" value={formData.advice} onChange={(e) => handleChange("advice", e.target.value)}
            className={getFieldClass("advice")} 
          />
        </div>

        {/* Save/Print Action */}
        <div className="flex justify-end pt-4 mt-2 border-t border-slate-100">
          <button className="btn-primary px-8">💾 Save Clinical Record</button>
        </div>

      </div>
    </div>
  );
}