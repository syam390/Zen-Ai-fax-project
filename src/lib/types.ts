
export type Referral = {
  id: string;
  patientName: string;
  referringDoctor: string;
  specialist: string;
  createdAt: Date;
  status: 'Pending' | 'Processed' | 'Error';
  summary?: string;
};

export type Activity = {
  id: string;
  action: string;
  details: string;
  timestamp: Date;
  referralId?: string;
};
