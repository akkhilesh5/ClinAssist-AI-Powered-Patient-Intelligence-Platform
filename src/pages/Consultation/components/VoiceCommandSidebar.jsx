import { Mic, Eraser, Activity } from "lucide-react";

export default function VoiceCommandSidebar({ isListening, toggleListening, rawTranscript }) {
  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* Controls Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col gap-4">
        
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-500 uppercase">Acoustic Level</label>
          <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm text-slate-700 bg-slate-50 focus:outline-none focus:border-brand-500">
            <option>Stereo Mix (Realtek HD Audio Stereo input)</option>
            <option>Default Microphone Array</option>
          </select>
        </div>

        <button 
          onClick={toggleListening}
          className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all flex items-center justify-center gap-2 shadow-sm active:scale-95 ${
            isListening 
              ? "bg-red-500 hover:bg-red-600 animate-pulse" 
              : "bg-red-500 hover:bg-red-600"
          }`}
        >
          {isListening ? "STOP LISTENING" : "START LISTENING"}
        </button>

        <div className={`text-center py-2 rounded-lg font-bold text-sm ${
          isListening ? "bg-green-100 text-green-700" : "bg-slate-800 text-slate-300"
        }`}>
          {isListening ? "Listening Active..." : "System Idle"}
        </div>
      </div>

      {/* Instructions Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
          How to Navigate
        </h3>
        
        <div className="flex flex-col gap-4">
          <div>
            <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2 mb-2">
              <Mic size={16} className="text-brand-500" /> NAVIGATION
            </h4>
            <p className="text-xs text-slate-500 mb-2">Say "Change to..." followed by:</p>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs font-medium text-slate-600 pl-6">
              <li>Name</li><li>Symptoms</li>
              <li>Age</li><li>Diagnosis</li>
              <li>Vitals</li><li>Medications</li>
              <li>Labs</li><li>Advice</li>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2 mb-2">
              <Eraser size={16} className="text-amber-500" /> EDITING
            </h4>
            <ul className="text-xs font-medium text-slate-600 pl-6 space-y-1 list-disc">
              <li>"Undo" (Reverts last phrase)</li>
              <li>"Delete all" (Clears active box)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Raw Transcript Pipeline */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex-1 flex flex-col min-h-[250px]">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Activity size={14} /> Raw Transcript Pipeline
        </h3>
        <textarea 
          readOnly
          value={rawTranscript}
          className="flex-1 w-full bg-slate-50 border border-slate-100 rounded-lg p-3 text-sm font-mono text-slate-600 resize-none focus:outline-none"
          placeholder="Live speech-to-text feed will appear here..."
        />
      </div>

    </div>
  );
}