// function Navbar() {
//   // In a real setup, these details can come from your Auth Context or state management
//   const doctorInfo = {
//     name: "Dr. Sharma",
//     role: "Senior Consultant",
//     department: "General Medicine",
//   };

//   return (
//     <header style={styles.navbar}>
//       {/* Left side: Quick Context/Breadcrumb indicator */}
//       <div style={styles.headerTitle}>
//         <span style={styles.hospitalTag}>AIIMS Raipur</span>
//         <span style={styles.systemBadge}>E-Prescription System</span>
//       </div>

//       {/* Right side: Doctor Profile & Quick Controls */}
//       <div style={styles.userSection}>
//         <div style={styles.statusIndicator}>
//           <span style={styles.statusDot}></span>
//           <span style={styles.statusText}>Live Transcription Ready</span>
//         </div>

//         <div style={styles.divider}></div>

//         <div style={styles.profile}>
//           <div style={styles.avatar}>
//             {doctorInfo.name
//               .split(" ")
//               .map((n) => n[0])
//               .join("")}
//           </div>
//           <div style={styles.profileDetails}>
//             <span style={styles.doctorName}>{doctorInfo.name}</span>
//             <span style={styles.doctorRole}>
//               {doctorInfo.role} • {doctorInfo.department}
//             </span>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// const styles = {
//   navbar: {
//     height: "64px",
//     backgroundColor: "#ffffff",
//     borderBottom: "1px solid #e2e8f0",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "0 24px",
//   },
//   headerTitle: {
//     display: "flex",
//     alignItems: "center",
//     gap: "10px",
//   },
//   hospitalTag: {
//     fontWeight: "700",
//     fontSize: "15px",
//     color: "#0f172a",
//   },
//   systemBadge: {
//     backgroundColor: "#e0f2fe",
//     color: "#0369a1",
//     fontSize: "12px",
//     fontWeight: "600",
//     padding: "4px 8px",
//     borderRadius: "4px",
//   },
//   userSection: {
//     display: "flex",
//     alignItems: "center",
//     gap: "16px",
//   },
//   statusIndicator: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     backgroundColor: "#f0fdf4",
//     padding: "6px 12px",
//     borderRadius: "20px",
//     border: "1px solid #bbf7d0",
//   },
//   statusDot: {
//     width: "8px",
//     height: "8px",
//     borderRadius: "50%",
//     backgroundColor: "#22c55e",
//   },
//   statusText: {
//     fontSize: "12px",
//     color: "#15803d",
//     fontWeight: "500",
//   },
//   divider: {
//     width: "1px",
//     height: "24px",
//     backgroundColor: "#cbd5e1",
//   },
//   profile: {
//     display: "flex",
//     alignItems: "center",
//     gap: "10px",
//   },
//   avatar: {
//     width: "36px",
//     height: "36px",
//     borderRadius: "50%",
//     backgroundColor: "#2563eb",
//     color: "#ffffff",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     fontWeight: "600",
//     fontSize: "13px",
//   },
//   profileDetails: {
//     display: "flex",
//     flexDirection: "column",
//   },
//   doctorName: {
//     fontSize: "13px",
//     fontWeight: "600",
//     color: "#1e293b",
//   },
//   doctorRole: {
//     fontSize: "11px",
//     color: "#64748b",
//   },
// };

// export default Navbar;


// src/components/layout/Navbar.jsx
import { Bell, Search, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10 flex items-center justify-between px-4 sm:px-8 shadow-sm">
      
      {/* Mobile Menu Icon & Optional Search */}
      <div className="flex items-center gap-4 flex-1">
        <button className="md:hidden text-slate-500 hover:text-slate-900">
          <Menu size={24} />
        </button>

        {/* Global Search Bar (Practo style) */}
        <div className="hidden sm:flex items-center bg-slate-100 px-3 py-2 rounded-lg w-full max-w-md border border-transparent focus-within:border-brand-500 focus-within:bg-white transition-all">
          <Search size={18} className="text-slate-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search patients, UHID, or reports..." 
            className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400"
          />
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-brand-600 transition-colors rounded-full hover:bg-brand-50">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
        </button>
        
        {/* Logout Button */}
        <button 
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          Sign Out
        </button>
      </div>

    </header>
  );
}