// src/pages/Dashboard/components/PatientQueueTable.jsx
import { Play } from "lucide-react";

export default function PatientQueueTable({ headers, patients, onStartConsultation }) {
  const getBadgeClass = (status) => {
    if (status === "Completed") return "bg-green-100 text-green-700";
    if (status === "In Progress") return "bg-amber-100 text-amber-700";
    return "bg-blue-100 text-blue-700";
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm overflow-x-auto">
      <h2 className="text-lg font-bold text-slate-800 mb-4">Today's Patient Queue</h2>
      
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b-2 border-slate-100">
            {headers?.map((item) => (
              <th key={item} className="pb-3 text-xs uppercase tracking-wider font-semibold text-slate-500">
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {patients?.map((p) => (
            <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors">
              <td className="py-4 text-sm font-semibold text-slate-800">{p.id}</td>
              <td className="py-4 text-sm text-slate-700">{p.name}</td>
              <td className="py-4 text-sm text-slate-600">{p.age} Y / {p.gender}</td>
              <td className="py-4 text-sm">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getBadgeClass(p.status)}`}>
                  {p.status}
                </span>
              </td>
              <td className="py-4 text-sm">
                <button 
                  onClick={() => onStartConsultation(p)} 
                  className="bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold py-1.5 px-3 rounded-lg text-xs transition-colors flex items-center gap-1"
                >
                  Start <Play size={12} className="fill-current" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}