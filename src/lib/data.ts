import type { Referral, Activity } from "./types";
import { Timestamp } from "firebase/firestore";

// This file is now deprecated and will be removed in a future update.
// Data is now fetched from Firebase Firestore.

export const referrals: Referral[] = [
  {
    id: "REF001",
    patientName: "John Doe",
    referringDoctor: "Dr. Smith",
    specialist: "Dr. Jones (Cardiology)",
    createdAt: Timestamp.fromDate(new Date("2024-05-20")),
    status: "Processed",
  },
];

export const activityLog: Activity[] = [
  {
    id: "ACT001",
    action: "Document Uploaded",
    details: "referral_form_patient_x.pdf",
    timestamp: Timestamp.fromDate(new Date()),
  },
];
