export type KYCStatus = 'idle' | 'verifying' | 'verified' | 'failed';

export interface PANDetails {
  panNumber: string;
  name: string;
  dateOfBirth: string;
  category: string; // Individual, Company, etc.
}

export interface VerifyPANRequest {
  panNumber: string;
  userId: string;
}

export interface VerifyPANResponse {
  success: boolean;
  panDetails: PANDetails;
  message: string;
}

export interface KYCState {
  panNumber: string | null;
  panStatus: KYCStatus;
  panDetails: PANDetails | null;
  aadhaarStatus: KYCStatus;
  kycCompleted: boolean;
  error: string | null;
}
