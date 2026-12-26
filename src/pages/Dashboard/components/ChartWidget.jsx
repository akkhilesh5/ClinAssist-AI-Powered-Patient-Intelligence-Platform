// src/pages/Dashboard/components/ChartWidget.jsx
export default function ChartWidget() {
  const chartData = [
    { day: "Mon", height: "50%" }, { day: "Tue", height: "75%" },
    { day: "Wed", height: "60%" }, { day: "Thu", height: "90%" },
    { day: "Fri", height: "85%" }, { day: "Sat", height: "40%" },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-800">📊 Weekly OPD Patient Trend</h2>
      <div className="h-48 border border-dashed border-slate-200 rounded-lg mt-4 flex items-end justify-around p-4 relative">
        {/* Background Grid Lines (Optional visual touch) */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
          <div className="border-b border-slate-300 w-full"></div>
          <div className="border-b border-slate-300 w-full"></div>
          <div className="border-b border-slate-300 w-full"></div>
        </div>

        {chartData.map((data) => (
          <div key={data.day} className="flex flex-col items-center gap-2 h-full justify-end w-[12%] z-10">
            <div 
              className="w-full bg-brand-500 rounded-t-md transition-all duration-500 hover:bg-brand-600" 
              style={{ height: data.height }}
            ></div>
            <span className="text-xs text-slate-500 font-medium">{data.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}