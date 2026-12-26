import { useState } from "react";
import {
  Upload,
  FileText,
  Sparkles,
  Pill,
  Activity,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Loader2,
} from "lucide-react";

const SAMPLE_LAB_RESULT = {
  documentType: "Lab Report (CBC + Metabolic Panel)",
  patientName: "Ramesh Kumar (UHID-10021)",
  reportDate: "24 Dec 2026",
  summary:
    "HbA1c improved from 7.8% to 7.1% over the last 3 months, indicating better glycemic control. LDL cholesterol remains mildly elevated; continue statin therapy and review in 8 weeks.",
  metrics: [
    { name: "HbA1c", previous: "7.8%", current: "7.1%", ref: "< 6.5%", status: "High", trend: "down" },
    { name: "Fasting Glucose", previous: "148 mg/dL", current: "126 mg/dL", ref: "70–100 mg/dL", status: "High", trend: "down" },
    { name: "Hemoglobin", previous: "13.2 g/dL", current: "13.8 g/dL", ref: "13.0–17.0 g/dL", status: "Normal", trend: "up" },
    { name: "LDL Cholesterol", previous: "142 mg/dL", current: "134 mg/dL", ref: "< 100 mg/dL", status: "High", trend: "down" },
    { name: "Serum Creatinine", previous: "0.9 mg/dL", current: "0.9 mg/dL", ref: "0.7–1.3 mg/dL", status: "Normal", trend: "flat" },
  ],
};

const SAMPLE_RX_RESULT = {
  documentType: "Scanned Prescription",
  patientName: "Priya Sharma (UHID-10022)",
  reportDate: "22 Dec 2026",
  summary:
    "3 active medications extracted. No severe drug-drug interactions detected. Recommend taking Metformin with meals to minimize GI discomfort.",
  medications: [
    { drug: "Tab. Metformin 500mg", dosage: "1-0-1 (After food)", duration: "30 days", note: "Glycemic control" },
    { drug: "Tab. Atorvastatin 10mg", dosage: "0-0-1 (At night)", duration: "30 days", note: "Lipid management" },
    { drug: "Tab. Telmisartan 40mg", dosage: "1-0-0 (Morning)", duration: "30 days", note: "Blood pressure" },
  ],
  alerts: ["Verify renal function (eGFR) every 6 months while on Metformin."],
};

export default function Analyzer() {
  const [mode, setMode] = useState("report"); // "report" | "prescription"
  const [fileName, setFileName] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const runAnalysis = (selectedFileName, targetMode = mode) => {
    setFileName(selectedFileName);
    setAnalyzing(true);
    setResult(null);

    // Replace this timeout with your FastAPI call: POST /api/reports/analyze
    setTimeout(() => {
      setResult(targetMode === "report" ? SAMPLE_LAB_RESULT : SAMPLE_RX_RESULT);
      setAnalyzing(false);
    }, 900);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) runAnalysis(file.name);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Report & Prescription Analyzer</h1>
          <p className="text-sm text-slate-500 mt-1">
            Upload lab reports or prescriptions to extract structured clinical data, summaries, and value trends.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => { setMode("report"); setResult(null); setFileName(""); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition ${
              mode === "report" ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Activity size={16} />
            Lab Report
          </button>
          <button
            type="button"
            onClick={() => { setMode("prescription"); setResult(null); setFileName(""); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition ${
              mode === "prescription" ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Pill size={16} />
            Prescription
          </button>
        </div>
      </div>

      {/* Upload Zone */}
      <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-blue-400 transition">
        <div className="mx-auto w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
          <Upload size={22} />
        </div>
        <h3 className="text-base font-semibold text-slate-800">
          {mode === "report" ? "Upload Laboratory Report (PDF, PNG, JPG)" : "Upload Prescription Image or PDF"}
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          AI extracts key values, flags abnormalities, and compares against prior records.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">
            <FileText size={16} />
            Choose File
            <input type="file" accept=".pdf,image/*" className="hidden" onChange={handleFileChange} />
          </label>
          <button
            type="button"
            onClick={() =>
              runAnalysis(mode === "report" ? "Sample_CBC_HbA1c_Report.pdf" : "Sample_OPD_Prescription.jpg", mode)
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
          >
            <Sparkles size={16} className="text-blue-600" />
            Try Sample {mode === "report" ? "Lab Report" : "Prescription"}
          </button>
        </div>

        {fileName && (
          <p className="mt-3 text-xs font-medium text-slate-500">
            Selected: <span className="text-slate-800">{fileName}</span>
          </p>
        )}
      </div>

      {/* Loading State */}
      {analyzing && (
        <div className="bg-white border border-slate-200 rounded-xl p-10 flex flex-col items-center justify-center gap-3">
          <Loader2 size={28} className="text-blue-600 animate-spin" />
          <p className="text-sm font-medium text-slate-600">Extracting clinical entities & comparing history…</p>
        </div>
      )}

      {/* Results */}
      {result && !analyzing && (
        <div className="space-y-6">
          {/* AI Summary Card */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-5">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
              <div className="flex items-center gap-2 text-blue-700 font-semibold text-sm">
                <Sparkles size={16} />
                AI Clinical Summary — {result.documentType}
              </div>
              <span className="text-xs font-medium text-slate-500">
                {result.patientName} • {result.reportDate}
              </span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">{result.summary}</p>
          </div>

          {/* Lab Metrics Comparison Table */}
          {mode === "report" && result.metrics && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">Extracted Lab Values & Trend Comparison</h2>
                <span className="text-xs text-slate-500">Compared vs. previous visit</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Investigation</th>
                      <th className="px-5 py-3">Previous</th>
                      <th className="px-5 py-3">Current</th>
                      <th className="px-5 py-3">Reference Range</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {result.metrics.map((m) => (
                      <tr key={m.name} className="hover:bg-slate-50/60">
                        <td className="px-5 py-3.5 font-semibold text-slate-800">{m.name}</td>
                        <td className="px-5 py-3.5 text-slate-500">{m.previous}</td>
                        <td className="px-5 py-3.5 font-bold text-slate-900 flex items-center gap-1.5">
                          {m.current}
                          {m.trend === "down" && <TrendingDown size={15} className="text-emerald-600" />}
                          {m.trend === "up" && <TrendingUp size={15} className="text-blue-600" />}
                        </td>
                        <td className="px-5 py-3.5 text-slate-500">{m.ref}</td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              m.status === "Normal"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {m.status === "Normal" ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                            {m.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Prescription Medications Table */}
          {mode === "prescription" && result.medications && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-slate-200">
                <h2 className="text-base font-bold text-slate-900">Extracted Medications</h2>
              </div>
              <div className="divide-y divide-slate-100">
                {result.medications.map((med) => (
                  <div key={med.drug} className="px-5 py-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-900">{med.drug}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{med.note}</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-medium">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">{med.dosage}</span>
                      <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700">{med.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
              {result.alerts?.length > 0 && (
                <div className="px-5 py-3 bg-amber-50 border-t border-amber-100 text-xs text-amber-800 flex items-center gap-2">
                  <AlertTriangle size={14} />
                  {result.alerts[0]}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
