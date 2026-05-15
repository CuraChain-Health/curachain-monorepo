export interface Patient {
  id: string;
  name: string;
  dob: string;
  condition: string;
  status: "active" | "discharged" | "pending";
}

export interface ClinicalCase {
  id: string;
  patientId: string;
  title: string;
  description: string;
  fundingGoal: number;
  fundingRaised: number;
  approved: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
}
