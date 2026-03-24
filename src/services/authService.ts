import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  sendPasswordResetEmail,
  sendEmailVerification,
  reload,
} from 'firebase/auth';
import { auth } from './firebase';
import { AuthUser } from '../types/auth';

// ─────────────────────────────────────────────
// DEMO MODE CONFIG
// Set this to `false` to switch to real Firebase auth.
// No screens need to be changed when toggling this.
// ─────────────────────────────────────────────
const USE_DEMO_AUTH = true;

const DEMO_USER: AuthUser = {
  uid: 'demo-uid-001',
  email: 'demo@silvra.com',
  phoneNumber: null,
  displayName: 'Demo User',
  isAnonymous: false,
};

const DEMO_CREDENTIALS = {
  email: 'demo@silvra.com',
  password: 'Demo@123',
};

// In-memory store for demo auth state
let _demoSignedIn = false;
let _demoAuthCallback: ((user: AuthUser | null) => void) | null = null;

// Simulate network delay
const delay = (ms = 1200) => new Promise((res) => setTimeout(res, ms));

// ─────────────────────────────────────────────
// Helper
// ─────────────────────────────────────────────
const mapToAuthUser = (user: User): AuthUser => ({
  uid: user.uid,
  email: user.email,
  phoneNumber: user.phoneNumber,
  displayName: user.displayName,
  isAnonymous: user.isAnonymous,
});

// ─────────────────────────────────────────────
// Auth State
// ─────────────────────────────────────────────
export const getCurrentUser = (): AuthUser | null => {
  if (USE_DEMO_AUTH) return _demoSignedIn ? DEMO_USER : null;
  const user = auth.currentUser;
  return user ? mapToAuthUser(user) : null;
};

export const isEmailVerified = (): boolean => {
  if (USE_DEMO_AUTH) return _demoSignedIn;
  return auth.currentUser?.emailVerified ?? false;
};

export const subscribeToAuthState = (callback: (user: AuthUser | null) => void) => {
  if (USE_DEMO_AUTH) {
    _demoAuthCallback = callback;
    // Fire immediately with current state
    callback(_demoSignedIn ? DEMO_USER : null);
    // Return unsubscribe
    return () => { _demoAuthCallback = null; };
  }
  return onAuthStateChanged(auth, (user) => {
    callback(user ? mapToAuthUser(user) : null);
  });
};

// ─────────────────────────────────────────────
// Login
// ─────────────────────────────────────────────
export const loginWithEmail = async (email: string, password: string): Promise<AuthUser> => {
  if (USE_DEMO_AUTH) {
    await delay();
    if (
      email.toLowerCase().trim() === DEMO_CREDENTIALS.email &&
      password === DEMO_CREDENTIALS.password
    ) {
      _demoSignedIn = true;
      _demoAuthCallback?.(DEMO_USER);
      return DEMO_USER;
    }
    const err: any = new Error('Invalid email or password. Use demo@silvra.com / Demo@123');
    err.code = 'auth/invalid-credential';
    throw err;
  }
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return mapToAuthUser(credential.user);
};

// One-tap demo login — no credentials required
export const demoLogin = async (): Promise<AuthUser> => {
  await delay(600);
  _demoSignedIn = true;
  _demoAuthCallback?.(DEMO_USER);
  return DEMO_USER;
};

// ─────────────────────────────────────────────
// Register
// ─────────────────────────────────────────────
export const registerWithEmail = async (
  email: string,
  password: string
): Promise<AuthUser> => {
  if (USE_DEMO_AUTH) {
    await delay();
    // Mock — simulate account creation without real Firebase
    const mockUser: AuthUser = {
      uid: 'mock-uid-' + Date.now(),
      email,
      phoneNumber: null,
      displayName: null,
      isAnonymous: false,
    };
    _demoSignedIn = true;
    _demoAuthCallback?.(mockUser);
    return mockUser;
  }
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await sendEmailVerification(credential.user);
  return mapToAuthUser(credential.user);
};

// ─────────────────────────────────────────────
// Email Verification
// ─────────────────────────────────────────────
export const resendVerificationEmail = async (): Promise<void> => {
  if (USE_DEMO_AUTH) {
    await delay(800);
    return; // No-op in demo
  }
  const user = auth.currentUser;
  if (!user) throw new Error('No authenticated user found.');
  await sendEmailVerification(user);
};

export const reloadAndCheckVerification = async (): Promise<boolean> => {
  if (USE_DEMO_AUTH) {
    await delay(600);
    return true; // Demo: always treat as verified
  }
  const user = auth.currentUser;
  if (!user) return false;
  await reload(user);
  return user.emailVerified;
};

// ─────────────────────────────────────────────
// Password Reset
// ─────────────────────────────────────────────
export const resetPassword = async (email: string): Promise<void> => {
  if (USE_DEMO_AUTH) {
    await delay(800);
    return; // No-op in demo
  }
  await sendPasswordResetEmail(auth, email);
};

// ─────────────────────────────────────────────
// Logout
// ─────────────────────────────────────────────
export const logoutUser = async (): Promise<void> => {
  if (USE_DEMO_AUTH) {
    await delay(400);
    _demoSignedIn = false;
    _demoAuthCallback?.(null);
    return;
  }
  await signOut(auth);
};

// ─────────────────────────────────────────────
// Password Update
// ─────────────────────────────────────────────
export const updateUserPassword = async (
  currentPassword: string,
  newPassword: string
): Promise<void> => {
  if (USE_DEMO_AUTH) {
    await delay(800);
    if (currentPassword !== DEMO_CREDENTIALS.password) {
      const err: any = new Error('Current password is incorrect.');
      err.code = 'auth/wrong-password';
      throw err;
    }
    // Mock: accept the change silently
    return;
  }
  // Real Firebase: reauthenticate then update
  const user = auth.currentUser;
  if (!user || !user.email) throw new Error('No authenticated user found.');
  const { EmailAuthProvider, reauthenticateWithCredential, updatePassword } = await import('firebase/auth');
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
  await updatePassword(user, newPassword);
};

// ─── OTP / Phone Auth (Mock) ───────────────────────────────────────────────
export const sendOtpToPhone = async (phoneNumber: string): Promise<{ verificationId: string }> => {
  await delay(1000);
  console.log(`[Mock] OTP sent to ${phoneNumber}: 123456`);
  return { verificationId: 'mock-verification-id' };
};

export const verifyOtpCode = async (verificationId: string, code: string): Promise<AuthUser> => {
  await delay(1200);
  if (code !== '123456') throw new Error('Invalid verification code.');
  _demoSignedIn = true;
  _demoAuthCallback?.(DEMO_USER);
  return DEMO_USER;
};

