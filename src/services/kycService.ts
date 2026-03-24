import { KycStatus, KycReviewPayload, PanVerificationResult } from '../types/kyc';
import { UserBankDetails } from '../types/bank';

const delay = (ms = 1200) => new Promise(res => setTimeout(res, ms));

let _mockKycStatus: KycStatus = 'UNVERIFIED';

export const getKycStatus = async (uid?: string): Promise<KycStatus> => {
  await delay(400);
  return _mockKycStatus;
};

export const initiateDigiLocker = async (): Promise<string> => {
  await delay();
  return 'dl-session-123';
};

export const pollDigiLockerStatus = async (sessionId: string) => {
  await delay(2500); // Simulate processing time
  // For demo, roughly 80% success rate
  if (Math.random() > 0.8) throw new Error('DigiLocker timeout');
  return { status: 'SUCCESS' };
};

export const verifyMobileOtp = async (mobile: string, otp: string) => {
  await delay(800);
  if (otp !== '123456') throw new Error('Invalid OTP');
  return true;
};

export const verifyPan = async (pan: string): Promise<PanVerificationResult> => {
  await delay(1000);
  if (pan.length !== 10) throw new Error('Invalid PAN format');
  return {
    pan: pan.toUpperCase(),
    fullName: 'JELIL AJAO',
    dob: '01/10/1990',
    isVerified: true
  };
};

export const savePersonalDetails = async (payload: any) => {
  await delay();
  return true;
};

export const saveSelfieVerification = async (payload: any) => {
  await delay();
  return true;
};

export const verifyBankDetails = async (payload: any) => {
  await delay(1500);
  return true;
};

export const submitKyc = async (uid: string, payload: KycReviewPayload) => {
  await delay(2000);
  _mockKycStatus = 'SUBMITTED';
  return true;
};
