import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { UserProfile } from '../types/auth';

const USERS_COLLECTION = 'users';

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    const snap = await getDoc(doc(db, USERS_COLLECTION, uid));
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error('[userService] getUserProfile error:', error);
    throw error;
  }
};

export const userProfileExists = async (uid: string): Promise<boolean> => {
  const profile = await getUserProfile(uid);
  return profile !== null;
};

export const createUserProfile = async (
  uid: string,
  payload: Partial<UserProfile>
): Promise<void> => {
  try {
    await setDoc(doc(db, USERS_COLLECTION, uid), {
      uid,
      fullName: payload.fullName ?? '',
      email: payload.email ?? '',
      mobileNumber: payload.mobileNumber ?? '',
      createdAt: serverTimestamp(),
      onboardingCompleted: true,
      authProvider: payload.authProvider ?? 'email',
      accountStatus: 'active',
      ...payload,
    });
  } catch (error) {
    console.error('[userService] createUserProfile error:', error);
    throw error;
  }
};

export const updateUserProfile = async (
  uid: string,
  payload: Partial<UserProfile>
): Promise<void> => {
  try {
    await updateDoc(doc(db, USERS_COLLECTION, uid), { ...payload });
  } catch (error) {
    console.error('[userService] updateUserProfile error:', error);
    throw error;
  }
};
