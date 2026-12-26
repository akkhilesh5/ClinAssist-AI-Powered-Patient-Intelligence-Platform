// src/pages/Dashboard/components/ActivityTimeline.jsx
export default function ActivityTimeline({ activities }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm h-full">
      <h2 className="text-lg font-bold text-slate-800 mb-4">⏱️ Recent Activity</h2>
      <div className="flex flex-col gap-6 mt-4">
        {activities?.map((act) => (
          <div key={act.id} className="relative pl-4 border-l-2 border-brand-500 flex flex-col gap-1">
            {/* Decorative dot on the timeline */}
            <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-brand-500 ring-4 ring-white"></div>
            
            <span className="text-xs font-bold text-brand-600">{act.time}</span>
            <p className="text-sm text-slate-700 leading-snug">{act.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}