// src/pages/Consultation/Consultation.jsx
import { useState, useEffect, useRef } from "react";
import VoiceSidebar from "./components/VoiceSidebar";
import ClinicalRecordForm from "./components/ClinicalRecordForm";
import { allPatientsList } from "../../constants/index"; // Pulling in our mock database

export default function Consultation() {
  const [isListening, setIsListening] = useState(false);
  const [rawTranscript, setRawTranscript] = useState("");
  const [activeField, setActiveField] = useState("symptoms");

  // Form Data State (Notice we added the "contact" field)
  const [formData, setFormData] = useState({
    name: "", ageSex: "", contact: "", vitals: "", symptoms: "", 
    diagnosis: "", medications: "", labs: "", advice: ""
  });

  const recognitionRef = useRef(null);
  const activeFieldRef = useRef(activeField);

  useEffect(() => {
    activeFieldRef.current = activeField;
  }, [activeField]);

  // Handle standard typing in the form
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // --- NEW: Handle Auto-fill when a patient is selected from the dropdown ---
  const handlePatientSelect = (patient) => {
    setFormData(prev => ({
      ...prev,
      name: patient.name,
      ageSex: `${patient.age} Y / ${patient.gender}`,
      contact: patient.phone || "N/A",
      vitals: "BP: 120/80, Temp: 98.6°F", // Mock default vitals
    }));
    
    // Automatically move the focus to symptoms after selecting a patient
    setActiveField("symptoms");
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-IN";

      recognition.onresult = (event) => {
        let interimTranscript = "";
        let finalTranscriptChunk = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscriptChunk += chunk + " ";
          } else {
            interimTranscript += chunk;
          }
        }

        setRawTranscript(prev => prev + finalTranscriptChunk + interimTranscript);

        if (finalTranscriptChunk) {
          processSmartRouting(finalTranscriptChunk.trim());
        }
      };

      recognition.onerror = (err) => console.error("Speech error:", err);
      recognition.onend = () => {
        if (isListening) recognition.start();
      };
      
      recognitionRef.current = recognition;
    }
  }, [isListening]);

  const toggleListening = () => {
    if (!recognitionRef.current) return alert("Speech recognition not supported in this browser.");
    
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setRawTranscript(prev => prev + "\n\n> System Idle. Listening stopped.\n");
      setActiveField(null);
    } else {
      setRawTranscript("> System Active. Awaiting voice input...\n\n");
      recognitionRef.current.start();
      setIsListening(true);
      setActiveField("symptoms");
    }
  };

  const processSmartRouting = (transcriptChunk) => {
    const lowerText = transcriptChunk.toLowerCase();
    let currentField = activeFieldRef.current;
    let textToAppend = transcriptChunk;

    const triggers = [
      { keywords: ["patient name", "name is"], key: "name" },
      { keywords: ["age", "gender", "sex"], key: "ageSex" },
      { keywords: ["vitals", "blood pressure", "temperature"], key: "vitals" },
      { keywords: ["symptoms", "complaints", "patient complains of"], key: "symptoms" },
      { keywords: ["diagnosis", "diagnosed with"], key: "diagnosis" },
      { keywords: ["medications", "prescription", "prescribe"], key: "medications" },
      { keywords: ["labs", "investigations", "tests"], key: "labs" },
      { keywords: ["advice", "follow up"], key: "advice" },
    ];

    for (let trigger of triggers) {
      for (let keyword of trigger.keywords) {
        if (lowerText.includes(keyword)) {
          currentField = trigger.key;
          setActiveField(currentField);
          
          const splitText = lowerText.split(keyword);
          textToAppend = splitText.length > 1 ? splitText[1].trim() : "";
          
          setRawTranscript(prev => prev + `\n\n[Auto-Routed to: ${trigger.key.toUpperCase()}]\n`);
          break;
        }
      }
    }

    if (currentField && textToAppend) {
      setFormData(prev => {
        const formattedText = textToAppend.charAt(0).toUpperCase() + textToAppend.slice(1);
        const existingText = prev[currentField];
        
        return {
          ...prev,
          [currentField]: existingText ? `${existingText} ${formattedText}` : formattedText
        };
      });
    }
  };

  return (
    <div className="w-full max-w-[1500px] mx-auto flex flex-col lg:flex-row gap-6 items-start h-[calc(100vh-80px)]">
      
      <div className="w-full lg:w-8/12 flex-shrink-0 h-full overflow-y-auto">
        <ClinicalRecordForm 
          formData={formData} 
          activeField={activeField} 
          handleChange={handleChange} 
          onPatientSelect={handlePatientSelect} // NEW: Pass the handler
          patientList={allPatientsList}         // NEW: Pass the mock data
        />
      </div>

      <div className="w-full lg:w-4/12 flex-shrink-0 h-full sticky top-0">
        <VoiceSidebar 
          isListening={isListening} 
          toggleListening={toggleListening} 
          rawTranscript={rawTranscript} 
        />
      </div>

    </div>
  );
}