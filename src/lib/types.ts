import { Timestamp } from 'firebase/firestore';

export type Referral = {
  id: string;
  patientName: string;
  referringDoctor: string;
  specialist: string;
  createdAt: Timestamp;
  status: 'Pending' | 'Processed' | 'Error';
  summary?: string;
};

export type Activity = {
  id: string;
  action: string;
  details: string;
  timestamp: Timestamp;
  referralId?: string;
};
