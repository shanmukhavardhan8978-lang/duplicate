import AsyncStorage from '@react-native-async-storage/async-storage';

// v2 key: bumped so existing users who completed the OLD onboarding
// (4-slide flow with SwipeToStart at the end) are shown the new flow.
const ONBOARDING_COMPLETED_KEY = '@onboarding_completed_v2';

export const hasCompletedOnboarding = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(ONBOARDING_COMPLETED_KEY);
    return value === 'true';
  } catch {
    return false;
  }
};

export const setOnboardingCompleted = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
  } catch {
    // silently fail — user will just see onboarding again next launch
  }
};

// Call this during development to reset the onboarding gate
export const resetOnboarding = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(ONBOARDING_COMPLETED_KEY);
  } catch {
    // ignore
  }
};

