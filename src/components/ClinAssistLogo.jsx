export default function ClinAssistLogo({ size = 34, showText = true }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className="flex items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shrink-0"
        style={{ width: size, height: size }}
      >
        <svg
          width={size * 0.62}
          height={size * 0.62}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3v18M3 12h18" />
          <circle cx="12" cy="12" r="9" strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      </div>
      {showText && (
        <div className="leading-tight">
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Clin<span className="text-blue-600">Assist</span>
          </span>
        </div>
      )}
    </div>
  );
}
