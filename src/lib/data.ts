import type { Referral, Activity } from "./types";

export const referrals: Referral[] = [
  {
    id: "REF001",
    patientName: "John Doe",
    referringDoctor: "Dr. Smith",
    specialist: "Dr. Jones (Cardiology)",
    date: "2024-05-20",
    status: "Processed",
  },
  {
    id: "REF002",
    patientName: "Jane Smith",
    referringDoctor: "Dr. Allen",
    specialist: "Dr. Patel (Dermatology)",
    date: "2024-05-19",
    status: "Pending",
  },
  {
    id: "REF003",
    patientName: "Peter Jones",
    referringDoctor: "Dr. White",
    specialist: "Dr. Green (Orthopedics)",
    date: "2024-05-18",
    status: "Error",
  },
  {
    id: "REF004",
    patientName: "Mary Johnson",
    referringDoctor: "Dr. Black",
    specialist: "Dr. King (Neurology)",
    date: "2024-05-17",
    status: "Processed",
  },
  {
    id: "REF005",
    patientName: "David Williams",
    referringDoctor: "Dr. Brown",
    specialist: "Dr. Wilson (Gastroenterology)",
    date: "2024-05-16",
    status: "Pending",
  },
];

export const activityLog: Activity[] = [
    {
      id: "ACT001",
      action: "Document Uploaded",
      details: "referral_form_patient_x.pdf",
      timestamp: "2 minutes ago",
    },
    {
      id: "ACT002",
      action: "AI Processing Started",
      details: "REF001 - John Doe",
      timestamp: "1 minute ago",
    },
    {
      id: "ACT003",
      action: "AI Summary Generated",
      details: "REF001 - John Doe",
      timestamp: "45 seconds ago",
    },
     {
      id: "ACT004",
      action: "AI Specialization Interpreted",
      details: "Cardiology (95% confidence)",
      timestamp: "30 seconds ago",
    },
    {
      id: "ACT005",
      action: "Submitted to EPIC",
      details: "REF001 - John Doe",
      timestamp: "10 seconds ago",
    },
];
