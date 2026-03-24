/**
 * userService.ts
 * Backend-ready user profile service.
 * Currently uses in-memory mock data. Swap implementations when real backend is ready.
 */

interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  username: string;
  avatarUrl?: string;
  memberSince: string;
  kycStatus: 'VERIFIED' | 'PENDING' | 'REJECTED';
  accountLevel: 'Gold Member' | 'Silver Member' | 'Standard';
}

import { UserBankDetails } from '../types/bank';

// ─── Mock store ───────────────────────────────────────────────────────────────
let _mockProfile: UserProfile = {
  uid: 'demo-uid-001',
  fullName: 'Jelil Ajao',
  email: 'demo@silvara.com',
  username: 'jelilajao',
  memberSince: 'Oct 2023',
  kycStatus: 'VERIFIED',
  accountLevel: 'Gold Member',
};

let _mockBankDetails: UserBankDetails = {
  bankName: 'Chase Manhattan Bank',
  accountHolderName: 'Johnathan Silver',
  accountNumber: '123456788821',
  accountNumberMasked: '• • • •   • • • •   8 8 2 1',
  accountNumberRaw: '123456788821',
  ifscCode: 'CHASUS33XXX',
  ifscOrSwift: 'CHASUS33XXX',
  accountType: 'Checking Account',
  isActive: true,
};

const delay = (ms = 800) => new Promise(res => setTimeout(res, ms));

// ─── Get profile ──────────────────────────────────────────────────────────────
export const getUserProfile = async (uid?: string): Promise<UserProfile> => {
  await delay(400);
  // When real backend: return API.get(`/users/${uid}/profile`)
  return { ..._mockProfile };
};

export const createUserProfile = async (uid: string, payload: any): Promise<UserProfile> => {
  await delay();
  _mockProfile = { ..._mockProfile, ...payload, uid };
  return { ..._mockProfile };
};

export const userProfileExists = async (uid: string): Promise<boolean> => {
  await delay(300);
  return uid === _mockProfile.uid;
};

// ─── Update profile ───────────────────────────────────────────────────────────
export const updateUserProfile = async (
  payload: Partial<Pick<UserProfile, 'fullName' | 'email' | 'avatarUrl'>>
): Promise<UserProfile> => {
  await delay();
  // When real backend: return API.patch(`/users/${_mockProfile.uid}/profile`, payload)
  _mockProfile = { ..._mockProfile, ...payload };
  return { ..._mockProfile };
};

// ─── Get bank details ─────────────────────────────────────────────────────────
export const getUserBankDetails = async (uid?: string): Promise<UserBankDetails> => {
  await delay(500);
  return { ..._mockBankDetails };
};

// ─── Update bank details ──────────────────────────────────────────────────────
export const updateUserBankDetails = async (
  payload: Partial<UserBankDetails>
): Promise<UserBankDetails> => {
  await delay(800);
  _mockBankDetails = { ..._mockBankDetails, ...payload };
  return { ..._mockBankDetails };
};
