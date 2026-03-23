import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { Shield, FileCheck } from 'lucide-react-native';
import { initiateDigiLocker, pollDigiLockerStatus } from '../../services/kycService';
import { KycHeader } from '../../components/kyc/KycHeader';

const C = {
  bg: '#F5F6FA',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  goldLight: '#FEF9C3',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
}

export default function DigiLockerLoadingScreen({ onBack, onNavigate }: Props) {
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    // Start verification
    runVerification();
  }, []);

  const runVerification = async () => {
    try {
      const sessionId = await initiateDigiLocker();
      const result = await pollDigiLockerStatus(sessionId);
      if (result.status === 'SUCCESS') {
        onNavigate?.('DigiLockerSuccess');
      } else {
        onNavigate?.('DigiLockerFailure');
      }
    } catch (e) {
      onNavigate?.('DigiLockerFailure');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={4} totalSteps={6} onBack={onBack} title="Verifying..." />

      <View style={styles.content}>
        <Animated.View style={[styles.iconWrap, { transform: [{ scale: pulseAnim }] }]}>
          <FileCheck size={40} color={C.gold} strokeWidth={1.5} />
        </Animated.View>

        <Text style={styles.title}>Fetching details securely</Text>
        <Text style={styles.subtitle}>
          Please do not close or minimize this app while we verify with government records.
        </Text>

        <View style={styles.loaderBox}>
          <ActivityIndicator size="large" color={C.gold} />
        </View>

        <View style={styles.secureFooter}>
          <Shield size={16} color={C.secondary} />
          <Text style={styles.secureText}>256-bit Secure Connection</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconWrap: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: C.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: C.primary,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: C.secondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
  },
  loaderBox: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    marginBottom: 60,
  },
  secureFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    position: 'absolute',
    bottom: 40,
  },
  secureText: {
    fontSize: 13,
    color: C.secondary,
    fontWeight: '500',
  },
});
