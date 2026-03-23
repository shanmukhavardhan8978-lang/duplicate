export interface AuthUser {
  uid: string;
  email: string | null;
  phoneNumber: string | null;
  displayName: string | null;
  isAnonymous: boolean;
}

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  createdAt: Date | string;
  onboardingCompleted: boolean;
  authProvider: 'phone' | 'email' | 'google';
  accountStatus: 'active' | 'suspended' | 'pending';
}

export interface OtpState {
  phoneNumber: string;
  verificationId: string | null;
  isLoading: boolean;
  error: string | null;
  codeSent: boolean;
}

export type AuthScreen = 'PhoneEntry' | 'OtpVerification' | 'Login' | 'CreateAccount';

export interface AuthFlowState {
  currentScreen: AuthScreen;
  phoneNumber: string;
  verificationId: string | null;
  isNewUser: boolean;
}
