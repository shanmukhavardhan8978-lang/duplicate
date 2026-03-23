import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { AlertTriangle, ServerCrash } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  red: '#EF4444',
  redLight: '#FEF2F2',
  gold: '#D4AF37',
  border: '#EAECF0',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
}

export default function DigiLockerFailureScreen({ onBack, onNavigate }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={4} totalSteps={6} onBack={onBack} title="Failed" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.iconWrap}>
          <ServerCrash size={40} color={C.red} strokeWidth={2} />
        </View>

        <Text style={styles.title}>Verification Failed</Text>
        <Text style={styles.subtitle}>
          We couldn't retrieve your details from DigiLocker at this moment. You can try again or use the manual fallback method to finish your KYC quickly.
        </Text>

        <View style={styles.warningCard}>
          <AlertTriangle size={20} color={C.gold} />
          <Text style={styles.warningText}>
            No data was shared or stored during this failed attempt. You remain secure.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.goldBtn} 
          activeOpacity={0.85}
          onPress={() => onNavigate?.('MobileVerification')}
        >
          <Text style={styles.goldBtnText}>Continue with Manual Entry</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={() => onNavigate?.('DigiLockerConsent')}>
          <Text style={styles.secondaryBtnText}>Try DigiLocker Again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 24, paddingBottom: 60, alignItems: 'center' },
  
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: C.redLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.5,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: C.secondary,
    lineHeight: 22,
    marginBottom: 32,
    textAlign: 'center',
  },

  warningCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.white,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEF08A',
    gap: 12,
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    color: C.primary,
    lineHeight: 18,
    fontWeight: '500',
  },

  footer: {
    paddingHorizontal: 20,
    paddingBottom: 34,
    paddingTop: 16,
    backgroundColor: C.bg,
  },
  goldBtn: {
    backgroundColor: C.gold,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: C.gold,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    marginBottom: 16,
  },
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
  secondaryBtn: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.secondary,
  },
});
