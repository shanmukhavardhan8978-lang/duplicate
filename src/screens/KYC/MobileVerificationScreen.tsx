import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { Phone, ShieldCheck } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  border: '#EAECF0',
  inputBg: '#F8F9FB',
  muted: '#9CA3AF',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string, params?: any) => void;
}

export default function MobileVerificationScreen({ onBack, onNavigate }: Props) {
  const [mobile, setMobile] = useState('');

  const handleContinue = () => {
    if (mobile.length >= 10) {
      onNavigate?.('OtpVerification', { mobile });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={2} totalSteps={6} onBack={onBack} title="Verify Mobile" />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Secure your account</Text>
        <Text style={styles.subtitle}>
          Enter your mobile number. We'll send you an OTP to verify your identity.
        </Text>

        <View style={styles.inputContainer}>
          <View style={styles.prefixBox}>
            <Text style={styles.prefixText}>+91</Text>
          </View>
          <View style={styles.inputBox}>
            <Phone size={18} color={C.muted} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter mobile number"
              placeholderTextColor={C.muted}
              keyboardType="number-pad"
              value={mobile}
              onChangeText={setMobile}
              maxLength={10}
              autoFocus
            />
          </View>
        </View>

        <View style={styles.secureCard}>
          <ShieldCheck size={20} color={C.goldDark} />
          <Text style={styles.secureText}>
            Your number is encrypted and never shared. We need it to stay compliant with financial regulations.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.goldBtn, mobile.length < 10 && styles.btnDisabled]} 
          activeOpacity={0.85}
          disabled={mobile.length < 10}
          onPress={handleContinue}
        >
          <Text style={styles.goldBtnText}>Verify &amp; Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 24, paddingBottom: 40 },
  
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.4,
    marginBottom: 8,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 15,
    color: C.secondary,
    lineHeight: 22,
    marginBottom: 32,
  },

  inputContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  prefixBox: {
    backgroundColor: C.white,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
  },
  prefixText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
  inputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    height: 56,
    paddingHorizontal: 14,
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: C.primary,
  },

  secureCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  secureText: {
    flex: 1,
    fontSize: 13,
    color: C.secondary,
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
  },
  btnDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
});
