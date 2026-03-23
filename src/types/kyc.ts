export type KycMethod = 'DIGILOCKER' | 'MANUAL';

export type KycStatus = 'UNVERIFIED' | 'IN_PROGRESS' | 'SUBMITTED' | 'VERIFIED' | 'REJECTED';

export type DigiLockerStatus = 'PENDING' | 'LOADING' | 'SUCCESS' | 'FAILED';

export interface PanVerificationResult {
  pan: string;
  fullName: string;
  dob?: string;
  isVerified: boolean;
}

export interface PersonalDetails {
  gender: string;
  occupation: string;
  maritalStatus: string;
}

export interface BankVerificationDetails {
  accountHolderName: string;
  accountNumber: string;
  ifscOrSwift: string;
  bankName: string;
  isVerified: boolean;
}

export interface KycReviewPayload {
  method: KycMethod;
  panVerified: boolean;
  aadhaarVerified: boolean;
  bankVerified: boolean;
  personalDetailsCompleted: boolean;
  selfieCaptured: boolean;
}
