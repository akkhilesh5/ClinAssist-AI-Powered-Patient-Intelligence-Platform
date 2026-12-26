// src/pages/Dashboard/components/StatCard.jsx
import { Users, CheckCircle2, Clock, Sparkles } from "lucide-react";

export default function StatCard({ title, count, type }) {
  const isAi = type === "ai";
  
  // Dynamic Icon Selection
  const Icon = 
    type === "success" ? CheckCircle2 : 
    type === "warning" ? Clock : 
    isAi ? Sparkles : Users;

  // Dynamic Color Theme Selection
  const colorClasses = 
    type === "success" ? "text-green-600 bg-green-50" : 
    type === "warning" ? "text-amber-600 bg-amber-50" : 
    isAi ? "text-purple-600 bg-purple-50 ring-1 ring-purple-200" : "text-brand-600 bg-brand-50";

  return (
    <div className={`flex items-center p-6 bg-white rounded-xl shadow-sm border border-slate-200 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default ${isAi ? 'ring-1 ring-purple-200' : ''}`}>
      
      {/* Icon Circle */}
      <div className={`p-4 rounded-full mr-4 ${colorClasses}`}>
        <Icon size={24} strokeWidth={2.5} />
      </div>

      {/* Text Data */}
      <div>
        <p className="text-sm font-semibold text-slate-500 mb-1">{title}</p>
        <h3 className={`text-2xl font-bold ${isAi ? 'text-purple-700' : 'text-slate-800'}`}>
          {count}
        </h3>
      </div>
      
    </div>
  );
}