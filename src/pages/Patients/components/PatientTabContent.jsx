// src/pages/Patients/components/PatientTabContent.jsx
import { Eye, Printer, ChevronRight } from "lucide-react";

export default function PatientTabContent({ activeTab, patient }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      
      {/* TAB 1: VITALS */}
      {activeTab === "vitals" && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(patient.vitals).map(([key, val]) => (
            <div key={key} className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-center hover:shadow-md transition-shadow">
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {key}
              </span>
              <span className="text-xl font-bold text-brand-600">{val}</span>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: HISTORY */}
      {activeTab === "history" && (
        <ul className="flex flex-col gap-3">
          {patient.medicalHistory.map((item, index) => (
            <li key={index} className="flex items-center gap-3 text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
              <ChevronRight size={16} className="text-brand-500" />
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* TAB 3: REPORTS */}
      {activeTab === "reports" && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Report Name</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Date</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Status</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {patient.reports.map((rep, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 text-sm font-bold text-slate-800">{rep.name}</td>
                  <td className="p-4 text-sm text-slate-600">{rep.date}</td>
                  <td className="p-4 text-sm">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                      {rep.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm">
                    <button className="flex items-center gap-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-1.5 px-3 rounded-lg text-xs transition-colors shadow-sm">
                      <Eye size={14} /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: PRESCRIPTIONS */}
      {activeTab === "prescriptions" && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Prescription ID</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Date</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Diagnosis</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Doctor</th>
                <th className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {patient.prescriptions.map((p, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 text-sm font-bold text-slate-800">{p.id}</td>
                  <td className="p-4 text-sm text-slate-600">{p.date}</td>
                  <td className="p-4 text-sm font-medium text-slate-700">{p.diagnosis}</td>
                  <td className="p-4 text-sm text-slate-600">{p.doctor}</td>
                  <td className="p-4 text-sm">
                    <button onClick={() => window.print()} className="flex items-center gap-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-1.5 px-3 rounded-lg text-xs transition-colors shadow-sm">
                      <Printer size={14} /> Print
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}