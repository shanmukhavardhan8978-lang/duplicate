import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';

// === Main app screens ===
import HomeScreen from './src/screens/Home/HomeScreen';
import InvestScreen from './src/screens/Invest/InvestScreen';
import RewardsScreen from './src/screens/Rewards/RewardsScreen';
import HistoryScreen from './src/screens/History/HistoryScreen';
import WealthCalculatorScreen from './src/screens/Calculator/WealthCalculatorScreen';
import ProfileScreen from './src/screens/Profile/ProfileScreen';
import ChangePasswordScreen from './src/screens/Profile/ChangePasswordScreen';
import UpdateProfileScreen from './src/screens/Profile/UpdateProfileScreen';
import BankDetailsScreen from './src/screens/Profile/BankDetailsScreen';
import BuyMetalScreen from './src/screens/Trade/BuyMetalScreen';
import ReviewPurchaseScreen from './src/screens/Trade/ReviewPurchaseScreen';
import PaymentScreen from './src/screens/Payment/PaymentScreen';
import PaymentSuccessScreen from './src/screens/Payment/PaymentSuccessScreen';
import LiquidateAssetsScreen from './src/screens/Withdraw/LiquidateAssetsScreen';
import ConfirmWithdrawalScreen from './src/screens/Withdraw/ConfirmWithdrawalScreen';
import WithdrawalSuccessScreen from './src/screens/Withdraw/WithdrawalSuccessScreen';
import WithdrawalFailedScreen from './src/screens/Withdraw/WithdrawalFailedScreen';
import DailySaveScreen from './src/screens/Plans/DailySaveScreen';
import WeeklySaveScreen from './src/screens/Plans/WeeklySaveScreen';
import MonthlySaveScreen from './src/screens/Plans/MonthlySaveScreen';
import DeliveryOptionsScreen from './src/screens/Delivery/DeliveryOptionsScreen';
import DeliveryAddressScreen from './src/screens/Delivery/DeliveryAddressScreen';
import ConfirmDeliveryScreen from './src/screens/Delivery/ConfirmDeliveryScreen';
import DeliverySuccessScreen from './src/screens/Delivery/DeliverySuccessScreen';
import TrackDeliveryScreen from './src/screens/Delivery/TrackDeliveryScreen';
import BottomNav from './src/components/common/BottomNavbar';

// === KYC Screens ===
import KycEntryScreen from './src/screens/KYC/KycEntryScreen';
import KycMethodScreen from './src/screens/KYC/KycMethodScreen';
import DigiLockerConsentScreen from './src/screens/KYC/DigiLockerConsentScreen';
import DigiLockerLoadingScreen from './src/screens/KYC/DigiLockerLoadingScreen';
import DigiLockerSuccessScreen from './src/screens/KYC/DigiLockerSuccessScreen';
import DigiLockerFailureScreen from './src/screens/KYC/DigiLockerFailureScreen';
import MobileVerificationScreen from './src/screens/KYC/MobileVerificationScreen';
import OtpVerificationScreen from './src/screens/KYC/OtpVerificationScreen';
import PanVerificationScreen from './src/screens/KYC/PanVerificationScreen';
import PanConfirmationScreen from './src/screens/KYC/PanConfirmationScreen';
import PersonalDetailsScreen from './src/screens/KYC/PersonalDetailsScreen';
import SelfieCaptureScreen from './src/screens/KYC/SelfieCaptureScreen';
import BankVerificationScreen from './src/screens/KYC/BankVerificationScreen';
import ReviewSubmitScreen from './src/screens/KYC/ReviewSubmitScreen';
import KycSubmittedStatusScreen from './src/screens/KYC/KycSubmittedStatusScreen';

// === Entry / Auth flow ===
import IntroSwipeScreen from './src/screens/Onboarding/IntroSwipeScreen';
import OnboardingScreen from './src/screens/Onboarding/OnboardingScreen';
import LoginScreen from './src/screens/Auth/LoginScreen';
import CreateAccountScreen from './src/screens/Auth/CreateAccountScreen';
import EmailVerificationPendingScreen from './src/screens/Auth/EmailVerificationPendingScreen';

// === Services ===
import { hasCompletedOnboarding } from './src/services/onboardingService';
import { subscribeToAuthState, getCurrentUser } from './src/services/authService';
import { AuthUser } from './src/types/auth';

// Screens that hide the bottom navbar
const NO_NAVBAR_SCREENS = [
  'IntroSwipe', 'Onboarding', 'Login', 'CreateAccount', 'EmailVerificationPending',
  'WealthCalculator', 'Profile', 'ChangePassword', 'UpdateProfile', 'BankDetails',
  'BuyMetal_GOLD', 'BuyMetal_SILVER',
  'ReviewPurchase', 'Payment', 'PaymentSuccess',
  'LiquidateAssets', 'ConfirmWithdrawal', 'WithdrawalSuccess', 'WithdrawalFailed', 'DailySave', 'WeeklySave', 'MonthlySave',
  // KYC 
  'KycEntry', 'KycMethod', 'DigiLockerConsent', 'DigiLockerLoading', 
  'DigiLockerSuccess', 'DigiLockerFailure', 'MobileVerification', 
  'OtpVerification', 'PanVerification', 'PanConfirmation', 
  'PersonalDetails', 'SelfieCapture', 'BankVerification', 
  'ReviewSubmit', 'KycSubmittedStatus',
  'DeliveryOptions', 'DeliveryAddress', 'ConfirmDelivery', 'DeliverySuccess', 'TrackDelivery',
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [routeParams, setRouteParams] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const authUnsubRef = useRef<(() => void) | null>(null);
  // Tracks whether we are actively in the onboarding flow so the live
  // auth subscriber cannot override it.
  const inOnboardingRef = useRef(false);

  useEffect(() => {
    initAppFlow();
    return () => { authUnsubRef.current?.(); };
  }, []);

  const initAppFlow = async () => {
    let onboardingDone = false;
    try {
      // ── DEV RESET ──────────────────────────────────────────────────────────
      // In development, reset onboarding on every cold boot so the intro flow
      // is always testable. Remove this block before releasing to production.
      if (__DEV__) {
        const { resetOnboarding } = await import('./src/services/onboardingService');
        await resetOnboarding();
      }
      // ── END DEV RESET ───────────────────────────────────────────────────────

      // STEP 1: Onboarding check — highest priority gate
      onboardingDone = await hasCompletedOnboarding();

      if (!onboardingDone) {
        inOnboardingRef.current = true;   // lock the live subscriber out
        setActiveTab('IntroSwipe');
        setIsLoading(false);
        return;  // do NOT register auth subscriber while in onboarding
      }

      // STEP 2: Auth check — synchronous, no race condition
      const currentUser = getCurrentUser();
      setActiveTab(currentUser ? 'Home' : 'Login');
      setIsLoading(false);

      // STEP 3: Live subscriber fires AFTER initial route is committed.
      // isBooting flag prevents the immediate synchronous demo callback
      // from overriding the route we just set above.
      let isBooting = true;
      authUnsubRef.current = subscribeToAuthState((u: AuthUser | null) => {
        if (isBooting) { isBooting = false; return; }  // skip first synchronous emission
        setActiveTab((prev) => {
          if (inOnboardingRef.current) return prev;  // never interrupt onboarding
          if (prev === 'IntroSwipe' || prev === 'Onboarding') return prev;
          return u ? 'Home' : 'Login';
        });
      });
      isBooting = false; // allow future emissions

    } catch (error) {
      console.error('[App] initAppFlow error:', error);
      setActiveTab(onboardingDone ? 'Login' : 'IntroSwipe');
      setIsLoading(false);
    }
  };

  const navigate = (screen: string, params?: any) => {
    // Once the user navigates away from onboarding into Login/Home,
    // lift the onboarding lock so the live auth subscriber can work normally.
    if (screen !== 'IntroSwipe' && screen !== 'Onboarding') {
      inOnboardingRef.current = false;
    }
    setRouteParams(params ?? null);
    setActiveTab(screen);
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#EAB308" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* === ENTRY FLOW === */}
      {activeTab === 'IntroSwipe' && (
        <IntroSwipeScreen onComplete={() => navigate('Onboarding')} />
      )}
      {activeTab === 'Onboarding' && (
        <OnboardingScreen onComplete={() => navigate('Login')} />
      )}
      {activeTab === 'Login' && (
        <LoginScreen
          onNavigate={navigate}
          onBack={() => navigate('Login')}
        />
      )}
      {activeTab === 'CreateAccount' && (
        <CreateAccountScreen
          onNavigate={navigate}
          onBack={() => navigate('Login')}
          route={{ params: routeParams }}
        />
      )}
      {activeTab === 'EmailVerificationPending' && (
        <EmailVerificationPendingScreen onNavigate={navigate} />
      )}

      {/* === MAIN APP === */}
      {activeTab === 'Home' && <HomeScreen onNavigate={navigate} />}
      {activeTab === 'Invest' && <InvestScreen onBack={() => navigate('Home')} onNavigate={navigate} />}
      {activeTab === 'Rewards' && <RewardsScreen onBack={() => navigate('Home')} />}
      {activeTab === 'WealthCalculator' && <WealthCalculatorScreen onBack={() => navigate('Home')} />}
      {activeTab === 'Profile' && <ProfileScreen onBack={() => navigate('Home')} onNavigate={navigate} />}
      {activeTab === 'ChangePassword' && <ChangePasswordScreen onBack={() => navigate('Profile')} />}
      {activeTab === 'UpdateProfile' && <UpdateProfileScreen onBack={() => navigate('Profile')} />}
      {activeTab === 'BankDetails' && <BankDetailsScreen onBack={() => navigate('Profile')} />}
      {activeTab === 'BuyMetal_GOLD' && <BuyMetalScreen onBack={() => navigate('Home')} onNavigate={navigate} mode="GOLD" route={{ params: routeParams }} />}
      {activeTab === 'BuyMetal_SILVER' && <BuyMetalScreen onBack={() => navigate('Home')} onNavigate={navigate} mode="SILVER" route={{ params: routeParams }} />}
      
      {/* KYC Flow */}
      {activeTab === 'KycEntry' && <KycEntryScreen onBack={() => navigate('Profile')} onNavigate={navigate} />}
      {activeTab === 'KycMethod' && <KycMethodScreen onBack={() => navigate('KycEntry')} onNavigate={navigate} />}
      {activeTab === 'DigiLockerConsent' && <DigiLockerConsentScreen onBack={() => navigate('KycMethod')} onNavigate={navigate} />}
      {activeTab === 'DigiLockerLoading' && <DigiLockerLoadingScreen onBack={() => navigate('DigiLockerConsent')} onNavigate={navigate} />}
      {activeTab === 'DigiLockerSuccess' && <DigiLockerSuccessScreen onNavigate={navigate} />}
      {activeTab === 'DigiLockerFailure' && <DigiLockerFailureScreen onBack={() => navigate('DigiLockerLoading')} onNavigate={navigate} />}
      {activeTab === 'MobileVerification' && <MobileVerificationScreen onBack={() => navigate('KycMethod')} onNavigate={navigate} />}
      {activeTab === 'OtpVerification' && <OtpVerificationScreen onBack={() => navigate('MobileVerification')} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'PanVerification' && <PanVerificationScreen onBack={() => navigate('OtpVerification')} onNavigate={navigate} />}
      {activeTab === 'PanConfirmation' && <PanConfirmationScreen onBack={() => navigate('PanVerification')} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'PersonalDetails' && <PersonalDetailsScreen onBack={() => navigate('PanConfirmation')} onNavigate={navigate} />}
      {activeTab === 'SelfieCapture' && <SelfieCaptureScreen onBack={() => navigate('PersonalDetails')} onNavigate={navigate} />}
      {activeTab === 'BankVerification' && <BankVerificationScreen onBack={() => navigate('SelfieCapture')} onNavigate={navigate} />}
      {activeTab === 'ReviewSubmit' && <ReviewSubmitScreen onBack={() => navigate('BankVerification')} onNavigate={navigate} />}
      {activeTab === 'KycSubmittedStatus' && <KycSubmittedStatusScreen onNavigate={navigate} />}
      {/* Checkout & Withdraw Flow */}
      {activeTab === 'ReviewPurchase' && <ReviewPurchaseScreen onBack={() => navigate('Home')} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'Payment' && <PaymentScreen onBack={() => navigate('ReviewPurchase', routeParams)} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'PaymentSuccess' && <PaymentSuccessScreen onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'LiquidateAssets' && <LiquidateAssetsScreen onBack={() => navigate('Home')} onNavigate={navigate} mode={routeParams?.mode} />}
      {activeTab === 'ConfirmWithdrawal' && <ConfirmWithdrawalScreen onBack={() => navigate('LiquidateAssets')} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'WithdrawalSuccess' && <WithdrawalSuccessScreen onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'WithdrawalFailed' && <WithdrawalFailedScreen onBack={() => navigate('LiquidateAssets')} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'DailySave' && <DailySaveScreen onBack={() => navigate('Home')} onNavigate={navigate} />}
      {activeTab === 'WeeklySave' && <WeeklySaveScreen onBack={() => navigate('Home')} onNavigate={navigate} />}
      {activeTab === 'MonthlySave' && <MonthlySaveScreen onBack={() => navigate('Home')} onNavigate={navigate} />}

      {activeTab === 'DeliveryOptions' && <DeliveryOptionsScreen onBack={() => navigate('Home')} onNavigate={navigate} />}
      {activeTab === 'DeliveryAddress' && <DeliveryAddressScreen onBack={() => navigate('DeliveryOptions')} onNavigate={navigate} />}
      {activeTab === 'ConfirmDelivery' && <ConfirmDeliveryScreen onBack={() => navigate('DeliveryAddress')} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'DeliverySuccess' && <DeliverySuccessScreen onNavigate={navigate} />}
      {activeTab === 'TrackDelivery' && <TrackDeliveryScreen onBack={() => navigate('Home')} route={{ params: routeParams }} />}

      {activeTab === 'History' && <HistoryScreen onBack={() => navigate('Home')} />}

      {/* === BOTTOM NAV === */}
      {!NO_NAVBAR_SCREENS.includes(activeTab) && (
        <BottomNav
          activeTab={activeTab}
          onTabPress={(tab: string) => navigate(tab)}
          theme={(activeTab === 'Invest' || activeTab === 'Rewards') ? 'dark' : 'light'}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0B0F' },
  center: { justifyContent: 'center', alignItems: 'center' },
});
