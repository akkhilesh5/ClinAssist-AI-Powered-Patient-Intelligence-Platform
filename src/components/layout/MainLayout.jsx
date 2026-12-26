


import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Stethoscope, Calculator, BookOpen, PenTool, X } from "lucide-react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout() {
  const location = useLocation();
  const [toolsOpen, setToolsOpen] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  // Trigger animation every time the route changes
  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [location.pathname]);

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden relative">
      <Sidebar />

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {/* This wrapper applies the smooth fade-up animation to every page! */}
          <div key={animationKey} className="page-animate h-full">
            <Outlet />
          </div>
        </main>

        {/* --- FLOATING DOCTOR QUICK TOOLS --- */}
        <div className="absolute bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          
          {/* Expanding Tool Menu */}
          {toolsOpen && (
            <div className="flex flex-col gap-2 page-animate">
              <button className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2.5 rounded-full shadow-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
                <Calculator size={16} className="text-brand-600" /> BMI & Dosages
              </button>
              <button className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2.5 rounded-full shadow-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
                <BookOpen size={16} className="text-brand-600" /> Drug Index
              </button>
              <button className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2.5 rounded-full shadow-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
                <PenTool size={16} className="text-brand-600" /> Quick Notes
              </button>
            </div>
          )}

          {/* Main Floating Action Button (FAB) */}
          <button 
            onClick={() => setToolsOpen(!toolsOpen)}
            className="h-14 w-14 bg-brand-600 hover:bg-brand-700 text-white rounded-full flex items-center justify-center shadow-xl transition-transform active:scale-95 duration-200"
          >
            {toolsOpen ? <X size={24} /> : <Stethoscope size={24} />}
          </button>
        </div>

      </div>
    </div>
  );
}