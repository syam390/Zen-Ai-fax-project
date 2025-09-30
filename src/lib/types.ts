export type Referral = {
  id: string;
  patientName: string;
  referringDoctor: string;
  specialist: string;
  date: string;
  status: "Pending" | "Processed" | "Error";
};

export type Activity = {
  id: string;
  action: string;
  details: string;
  timestamp: string;
};
