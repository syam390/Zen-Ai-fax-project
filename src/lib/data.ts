import type { Referral, Activity } from "./types";

export const referrals: Referral[] = [
  {
    id: "REF001",
    patientName: "John Doe",
    referringDoctor: "Dr. Smith",
    specialist: "Dr. Jones (Cardiology)",
    createdAt: new Date("2024-07-28"),
    status: "Processed",
    summary: "Patient John Doe referred to Cardiology for evaluation of chest pain. ECG and stress test recommended.",
  },
  {
    id: "REF002",
    patientName: "Jane Smith",
    referringDoctor: "Dr. Allen",
    specialist: "Dr. Brody (Dermatology)",
    createdAt: new Date("2024-07-27"),
    status: "Pending",
    summary: "Patient Jane Smith with a suspicious mole on her back. Biopsy is suggested for further analysis.",
  },
  {
    id: "REF003",
    patientName: "Peter Jones",
    referringDoctor: "Dr. Davis",
    specialist: "Dr. Crane (Orthopedics)",
    createdAt: new Date("2024-07-25"),
    status: "Error",
    summary: "Patient Peter Jones with chronic knee pain. MRI results were inconclusive. Needs re-evaluation.",
  },
    {
    id: "REF004",
    patientName: "Mary Williams",
    referringDoctor: "Dr. Wilson",
    specialist: "Dr. Grey (Neurology)",
    createdAt: new Date("2024-07-22"),
    status: "Processed",
    summary: "Patient Mary Williams experiencing frequent headaches. Neurological consultation required.",
  },
];

export const activityLog: Activity[] = [
  {
    id: "ACT001",
    action: "Document Uploaded",
    details: "referral_form_mary_w.pdf",
    timestamp: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    referralId: "REF004",
  },
  {
    id: "ACT002",
    action: "AI Analysis Complete",
    details: "Referral processed for Neurology",
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    referralId: "REF004",
  },
  {
    id: "ACT003",
    action: "Submitted to EPIC",
    details: "Referral ID REF004",
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    referralId: "REF004",
  },
  {
    id: "ACT004",
    action: "Document Uploaded",
    details: "referral_peter_j.txt",
    timestamp: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
    referralId: "REF003",
  },
    {
    id: "ACT005",
    action: "AI Analysis Failed",
    details: "Could not determine specialist from document.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    referralId: "REF003",
  },
];
