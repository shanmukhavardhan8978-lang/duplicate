import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';

// === Main app screens ===
import HomeScreen from './src/screens/Home/HomeScreen';
import InvestScreen from './src/screens/Invest/InvestScreen';
import RewardsScreen from './src/screens/Rewards/RewardsScreen';
import HistoryScreen from './src/screens/History/HistoryScreen';
import WealthCalculatorScreen from './src/screens/Calculator/WealthCalculatorScreen';
import ProfileScreen from './src/screens/Profile/ProfileScreen';
import BuyMetalScreen from './src/screens/Trade/BuyMetalScreen';
import ReviewPurchaseScreen from './src/screens/Trade/ReviewPurchaseScreen';
import PaymentScreen from './src/screens/Payment/PaymentScreen';
import PaymentSuccessScreen from './src/screens/Payment/PaymentSuccessScreen';
import LiquidateAssetsScreen from './src/screens/Withdraw/LiquidateAssetsScreen';
import DailySaveScreen from './src/screens/Plans/DailySaveScreen';
import WeeklySaveScreen from './src/screens/Plans/WeeklySaveScreen';
import MonthlySaveScreen from './src/screens/Plans/MonthlySaveScreen';
import DeliveryOptionsScreen from './src/screens/Delivery/DeliveryOptionsScreen';
import DeliveryAddressScreen from './src/screens/Delivery/DeliveryAddressScreen';
import ConfirmDeliveryScreen from './src/screens/Delivery/ConfirmDeliveryScreen';
import DeliverySuccessScreen from './src/screens/Delivery/DeliverySuccessScreen';
import TrackDeliveryScreen from './src/screens/Delivery/TrackDeliveryScreen';
import BottomNav from './src/components/common/BottomNavbar';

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
  'WealthCalculator', 'Profile', 'BuyMetal_GOLD', 'BuyMetal_SILVER',
  'ReviewPurchase', 'Payment', 'PaymentSuccess',
  'LiquidateAssets', 'DailySave', 'WeeklySave', 'MonthlySave',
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
      {activeTab === 'Profile' && <ProfileScreen onBack={() => navigate('Home')} />}
      {activeTab === 'BuyMetal_GOLD' && <BuyMetalScreen onBack={() => navigate('Home')} onNavigate={navigate} mode="GOLD" route={{ params: routeParams }} />}
      {activeTab === 'BuyMetal_SILVER' && <BuyMetalScreen onBack={() => navigate('Home')} onNavigate={navigate} mode="SILVER" route={{ params: routeParams }} />}
      
      {/* Checkout Flow */}
      {activeTab === 'ReviewPurchase' && <ReviewPurchaseScreen onBack={() => navigate('Home')} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'Payment' && <PaymentScreen onBack={() => navigate('ReviewPurchase', routeParams)} onNavigate={navigate} route={{ params: routeParams }} />}
      {activeTab === 'PaymentSuccess' && <PaymentSuccessScreen onNavigate={navigate} route={{ params: routeParams }} />}

      {activeTab === 'LiquidateAssets' && <LiquidateAssetsScreen onBack={() => navigate('Home')} mode="GOLD" />}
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
          theme={activeTab === 'History' ? 'light' : 'dark'}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0B0F' },
  center: { justifyContent: 'center', alignItems: 'center' },
});
