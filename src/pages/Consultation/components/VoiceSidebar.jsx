// src/pages/Consultation/components/VoiceSidebar.jsx
import { Mic, MicOff, Settings, Info } from "lucide-react";

export default function VoiceSidebar({ isListening, toggleListening, rawTranscript }) {
  return (
    <div className="flex flex-col gap-5 h-full">
      
      {/* STT Controls */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
          <Settings size={14} /> Acoustic Input
        </label>
        <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm text-slate-700 mb-4 outline-none focus:border-brand-500">
          <option>Default Microphone (System)</option>
          <option>External USB Mic</option>
        </select>

        <button 
          onClick={toggleListening}
          className={`w-full py-3 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${
            isListening 
              ? "bg-red-500 hover:bg-red-600 animate-pulse shadow-red-500/30" 
              : "bg-brand-600 hover:bg-brand-700 shadow-brand-500/30"
          }`}
        >
          {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          {isListening ? "STOP LISTENING" : "START LISTENING"}
        </button>

        <div className="mt-4 text-center">
          <span className={`text-xs font-bold uppercase tracking-widest ${isListening ? "text-red-500" : "text-slate-400"}`}>
            {isListening ? "● System Active & Listening" : "System Idle"}
          </span>
        </div>
      </div>

      {/* New Modern Navigation Guide */}
      <div className="bg-brand-50 p-5 rounded-xl border border-brand-100 shadow-sm">
        <h3 className="text-sm font-bold text-brand-800 flex items-center gap-2 mb-3">
          <Info size={16} /> Smart Voice Routing
        </h3>
        <p className="text-xs text-brand-700 leading-relaxed mb-3">
          The AI automatically detects sections based on your speech. Simply say the field name, followed by your notes.
        </p>
        <div className="bg-white p-3 rounded-lg border border-brand-100 text-xs text-slate-700 space-y-2 font-medium">
          <p><strong className="text-brand-600">Say:</strong> "Patient Name Ramesh Kumar"</p>
          <p><strong className="text-brand-600">Say:</strong> "Symptoms severe headache and fever"</p>
          <p><strong className="text-brand-600">Say:</strong> "Diagnosis viral infection"</p>
        </div>
      </div>

      {/* Raw Transcript Pipeline */}
      <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-sm flex-1 flex flex-col min-h-[250px]">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Raw Transcript Pipeline
        </label>
        <div className="flex-1 bg-slate-950 rounded-lg p-3 overflow-y-auto border border-slate-800 text-sm font-mono text-green-400 leading-relaxed">
          {rawTranscript || <span className="text-slate-600">Awaiting audio input...</span>}
        </div>
      </div>

    </div>
  );
}