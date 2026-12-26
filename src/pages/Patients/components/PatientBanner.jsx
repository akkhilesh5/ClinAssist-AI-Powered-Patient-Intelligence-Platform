// src/pages/Patients/components/PatientBanner.jsx
import { ArrowLeft, Mic, Mail, MapPin, Droplet } from "lucide-react";

export default function PatientBanner({ patient, onBack, onStartConsultation }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Main Banner Card */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        <div className="flex flex-col gap-3">
          <button 
            onClick={onBack} 
            className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-800 transition-colors w-fit"
          >
            <ArrowLeft size={16} /> Back to Patient List
          </button>
          
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              {patient.name} 
              <span className="text-sm font-medium bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200">
                {patient.id}
              </span>
            </h1>
            <p className="text-sm text-slate-500 mt-1 font-medium">
              {patient.age} Y / {patient.gender} • Contact: {patient.phone}
            </p>
          </div>
        </div>

        <button onClick={onStartConsultation} className="btn-primary w-full md:w-auto">
          <Mic size={18} /> Start Voice Consultation
        </button>
      </div>

      {/* Info Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-brand-50 text-brand-600 rounded-lg"><Mail size={20} /></div>
          <div>
            <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Email</span>
            <span className="text-sm font-semibold text-slate-800">{patient.email}</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><MapPin size={20} /></div>
          <div>
            <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Address</span>
            <span className="text-sm font-semibold text-slate-800">{patient.address}</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-red-50 text-red-600 rounded-lg"><Droplet size={20} /></div>
          <div>
            <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Blood Group</span>
            <span className="text-lg font-bold text-slate-800">{patient.bloodGroup}</span>
          </div>
        </div>
      </div>
    </div>
  );
}