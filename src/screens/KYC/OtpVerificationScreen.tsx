import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';
import { verifyMobileOtp } from '../../services/kycService';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  border: '#EAECF0',
  muted: '#9CA3AF',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
  route?: any;
}

export default function OtpVerificationScreen({ onBack, onNavigate, route }: Props) {
  const defaultMobile = '9876543210';
  const mobile = route?.params?.mobile || defaultMobile;
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    let interval = setInterval(() => {
      setTimer(t => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto focus next
    if (text !== '' && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (text: string, index: number) => {
    if (text === '' && index > 0) {
      inputs.current[index - 1]?.focus();
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length < 6) return;
    
    try {
      setLoading(true);
      await verifyMobileOtp(mobile, otpString);
      onNavigate?.('PanVerification');
    } catch (e: any) {
      Alert.alert('Verification Failed', e?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const isComplete = otp.every(d => d !== '');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={2} totalSteps={6} onBack={onBack} title="Verify OTP" />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Enter verification code</Text>
        <Text style={styles.subtitle}>
          We've sent a 6-digit code to +91 {mobile}
        </Text>

        <View style={styles.otpRow}>
          {otp.map((digit, i) => (
            <TextInput
              key={i}
              ref={ref => { inputs.current[i] = ref; }}
              style={[styles.otpBox, digit !== '' && styles.otpBoxFilled]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={t => handleChange(t, i)}
              onKeyPress={e => handleBackspace(e.nativeEvent.key === 'Backspace' ? '' : '1', i)}
              selectTextOnFocus
            />
          ))}
        </View>

        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn't receive the code?</Text>
          {timer > 0 ? (
            <Text style={styles.timerText}> Resend in {timer}s</Text>
          ) : (
            <TouchableOpacity onPress={() => setTimer(30)}>
              <Text style={styles.resendLink}> Resend now</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.secureCard}>
          <ShieldCheck size={18} color={C.goldDark} strokeWidth={2.5} />
          <Text style={styles.secureText}>
            For demo purposes, use OTP: 123456
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.goldBtn, (!isComplete || loading) && styles.btnDisabled]} 
          activeOpacity={0.85}
          disabled={!isComplete || loading}
          onPress={handleVerify}
        >
          {loading ? (
            <ActivityIndicator color={C.primary} />
          ) : (
            <Text style={styles.goldBtnText}>Verify OTP</Text>
          )}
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

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  otpBox: {
    width: 48,
    height: 56,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    fontSize: 24,
    fontWeight: '700',
    color: C.primary,
    textAlign: 'center',
  },
  otpBoxFilled: {
    borderColor: C.gold,
    backgroundColor: '#FFFEFA',
  },

  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  resendText: {
    fontSize: 14,
    color: C.secondary,
    fontWeight: '500',
  },
  timerText: {
    fontSize: 14,
    color: C.primary,
    fontWeight: '700',
  },
  resendLink: {
    fontSize: 14,
    color: C.goldDark,
    fontWeight: '700',
  },

  secureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEF08A',
    gap: 12,
    justifyContent: 'center',
  },
  secureText: {
    fontSize: 13,
    color: '#92400E',
    fontWeight: '600',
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
