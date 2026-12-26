// src/components/layout/Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  History,
  FileText,
  Sparkles,
  Settings,
} from "lucide-react";
import ClinAssistLogo from "../ClinAssistLogo";

export default function Sidebar() {
  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Patients", path: "/patients", icon: Users },
    { name: "Consultation", path: "/consultation", icon: Stethoscope },
    { name: "History", path: "/history", icon: History },
    { name: "Reports", path: "/reports", icon: FileText },
    { name: "AI Analyzer", path: "/analyzer", icon: Sparkles },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col shadow-sm hidden md:flex">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-slate-100">
        <ClinAssistLogo size={34} showText={true} />
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                isActive
                  ? "bg-brand-50 text-brand-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon
                  size={20}
                  className={isActive ? "text-brand-600" : "text-slate-400"}
                />
                {item.name}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Doctor Profile Snippet at Bottom */}
      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
          <div className="h-9 w-9 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-sm">
            DS
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-700">Dr. Sharma</span>
            <span className="text-xs text-slate-400">General Medicine</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
