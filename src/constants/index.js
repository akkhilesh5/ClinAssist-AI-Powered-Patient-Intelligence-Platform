// src/constants/index.js

// 1. Dashboard Table Headers
export const dashboardTable = [
  "Patient ID", 
  "Name", 
  "Age / Gender", 
  "Status", 
  "Action"
];

// 2. Mock Patients Queue
export const todayPatients = [
  { id: "UHID-10021", name: "Ramesh Kumar", age: 45, gender: "Male", status: "Waiting", time: "09:30 AM" },
  { id: "UHID-10022", name: "Priya Sharma", age: 32, gender: "Female", status: "In Progress", time: "10:00 AM" },
  { id: "UHID-10023", name: "Suresh Verma", age: 58, gender: "Male", status: "Completed", time: "10:30 AM" },
];

// 3. Mock Recent Activity
export const recentActivities = [
  { id: 1, time: "10:45 AM", text: "AI E-Prescription generated for Ramesh Kumar", type: "prescription" },
  { id: 2, time: "10:30 AM", text: "Lab report CBC synced for Suresh Verma", type: "lab" },
  { id: 3, time: "10:00 AM", text: "Consultation started with Priya Sharma", type: "consultation" },
];

// --------------------------------------------------------
// NEW: History Page Constants
// --------------------------------------------------------

// 4. History Table Headers
export const historyTable = [
  "Prescription ID",
  "Date",
  "UHID",
  "Patient Name",
  "Diagnosis",
  "Action"
];

// 5. Mock History Records
export const historyRecords = [
  { id: "PRES-2026-001", patientName: "Ramesh Kumar", uhid: "UHID-10021", date: "2026-07-24", diagnosis: "Acute URTI", doctor: "Dr. Sharma" },
  { id: "PRES-2026-002", patientName: "Suresh Verma", uhid: "UHID-10023", date: "2026-07-23", diagnosis: "Hypertension", doctor: "Dr. Sharma" },
  { id: "PRES-2026-003", patientName: "Meena Patel", uhid: "UHID-10015", date: "2026-07-20", diagnosis: "Type 2 Diabetes Review", doctor: "Dr. Sharma" },
];

// Add this to the bottom of src/constants/index.js

// 6. Patients Page Table Headers
export const patientsTableHeaders = [
  "UHID / ID", 
  "Patient Name", 
  "Age / Gender", 
  "Contact", 
  "Department", 
  "Status", 
  "Action"
];

// 7. Full Patients List
export const allPatientsList = [
  { id: "UHID-10021", name: "Ramesh Kumar", age: 45, gender: "Male", phone: "9876543210", dept: "General Medicine", status: "Waiting", time: "09:30 AM" },
  { id: "UHID-10022", name: "Priya Sharma", age: 32, gender: "Female", phone: "9812345678", dept: "General Medicine", status: "In Progress", time: "10:00 AM" },
  { id: "UHID-10023", name: "Suresh Verma", age: 58, gender: "Male", phone: "9711223344", dept: "Cardiology", status: "Completed", time: "10:30 AM" },
  { id: "UHID-10024", name: "Anita Devi", age: 29, gender: "Female", phone: "9988776655", dept: "General Medicine", status: "Waiting", time: "11:00 AM" },
];

// src/constants/index.js

// 8. Detailed Patient Profile Mock
export const mockPatientDetails = {
  id: "UHID-10021",
  name: "Ramesh Kumar",
  age: 45,
  gender: "Male",
  phone: "+91 9876543210",
  email: "ramesh.kumar@example.com",
  bloodGroup: "O+",
  address: "Raipur, Chhattisgarh",
  vitals: { bp: "120/80 mmHg", pulse: "72 bpm", temp: "98.6 °F", weight: "68 kg", spo2: "98%" },
  medicalHistory: [
    "Hypertension (Diagnosed 2021)",
    "No known drug allergies",
    "Previous Appendectomy (2018)",
  ],
  reports: [
    { name: "Complete Blood Count (CBC)", date: "2026-07-10", status: "Normal" },
    { name: "Chest X-Ray", date: "2026-05-15", status: "Clear" },
    { name: "HbA1c Glucose Test", date: "2026-03-02", status: "5.8% (Normal)" },
  ],
  prescriptions: [
    { id: "PRES-2026-089", date: "2026-06-12", diagnosis: "Acute URTI", doctor: "Dr. Sharma" },
    { id: "PRES-2026-012", date: "2026-01-20", diagnosis: "Seasonal Allergies", doctor: "Dr. Sharma" },
  ],
};

// src/constants/index.js

// 9. Reports Analytics Summary Cards
export const reportsStatsData = [
  { title: "Total Consultations", count: "1,248", change: "+12%", type: "primary" },
  { title: "Voice Prescriptions Generated", count: "1,085", change: "+18%", type: "teal" },
  { title: "AI Accuracy Rate", count: "96.4%", change: "+1.2%", type: "success" },
  { title: "Avg. Consultation Time", count: "4.2 mins", change: "-15%", type: "purple" },
];

// 10. Reports Top Clinical Conditions
export const topDiagnosesData = [
  { condition: "Acute Upper Respiratory Tract Infection", count: 342, percentage: "31%" },
  { condition: "Essential Hypertension", count: 215, percentage: "20%" },
  { condition: "Type 2 Diabetes Mellitus", count: 180, percentage: "16%" },
  { condition: "Acute Gastroenteritis", count: 124, percentage: "11%" },
  { condition: "Viral Fever / Pyrexia", count: 98, percentage: "9%" },
];

// src/constants/index.js

// 11. Default Settings States
export const initialProfileSettings = {
  name: "Dr. Sharma",
  doctorId: "DOC-AIIMS-409",
  department: "General Medicine",
  email: "dr.sharma@aiimsraipur.edu.in",
  phone: "+91 9876543210",
};

export const initialHospitalSettings = {
  name: "AIIMS Raipur",
  address: "GE Road, Tatibandh, Raipur, Chhattisgarh - 492099",
  opdUnit: "OPD Block A - General OPD",
  contactEmail: "opd@aiimsraipur.edu.in",
};