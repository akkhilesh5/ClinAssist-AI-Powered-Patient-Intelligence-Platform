// src/pages/Patients/components/PatientsTable.jsx
import { User, Play } from "lucide-react";

export default function PatientsTable({ headers, patients, onStartConsultation, onViewProfile }) {
  const getBadgeClass = (status) => {
    if (status === "Completed") return "bg-green-100 text-green-700";
    if (status === "In Progress") return "bg-amber-100 text-amber-700";
    return "bg-blue-100 text-blue-700";
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/50">
            {headers.map((header) => (
              <th key={header} className="p-4 text-xs uppercase tracking-wider font-bold text-slate-500">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {patients.length > 0 ? (
            patients.map((patient) => (
              <tr key={patient.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="p-4 text-sm font-bold text-slate-800">{patient.id}</td>
                <td className="p-4 text-sm font-semibold text-slate-700">{patient.name}</td>
                <td className="p-4 text-sm text-slate-600">{patient.age} Y / {patient.gender}</td>
                <td className="p-4 text-sm text-slate-600">{patient.phone}</td>
                <td className="p-4 text-sm text-slate-600">{patient.dept}</td>
                <td className="p-4 text-sm">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${getBadgeClass(patient.status)}`}>
                    {patient.status}
                  </span>
                </td>
                <td className="p-4 text-sm">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onViewProfile(patient.id)} 
                      className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-1.5 px-3 rounded-lg text-xs transition-colors"
                    >
                      <User size={14} /> Profile
                    </button>
                    <button 
                      onClick={() => onStartConsultation(patient)} 
                      className="flex items-center gap-1 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold py-1.5 px-3 rounded-lg text-xs transition-colors"
                    >
                      <Play size={12} className="fill-current" /> Start
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={headers.length} className="p-8 text-center text-slate-400 font-medium">
                No matching patients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}