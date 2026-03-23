import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ArrowLeft, Shield, HelpCircle, Clock } from 'lucide-react-native';
import OtpInputRow from '../../components/auth/OtpInputRow';
import { verifyOtpCode, sendOtpToPhone } from '../../services/authService';
import { userProfileExists } from '../../services/userService';

const COLORS = {
  gold: '#EAB308',
  background: '#F0F0F0',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  white: '#FFFFFF',
};

const RESEND_SECONDS = 45;

interface OtpVerificationScreenProps {
  onNavigate: (screen: string, params?: any) => void;
  onBack?: () => void;
  route?: { params?: { phone?: string; verificationId?: string } };
}

export default function OtpVerificationScreen({ onNavigate, onBack, route }: OtpVerificationScreenProps) {
  const phone = route?.params?.phone || '+91 98765 43210';
  const verificationId = route?.params?.verificationId || 'mock-id';

  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const startTimer = () => {
    setSeconds(RESEND_SECONDS);
    timerRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) { clearInterval(timerRef.current); return 0; }
        return s - 1;
      });
    }, 1000);
  };

  const handleResend = async () => {
    if (seconds > 0) return;
    try {
      await sendOtpToPhone(phone);
      startTimer();
    } catch (e: any) {
      setError(e.message || 'Failed to resend OTP.');
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < 6) { setError('Please enter the 6-digit OTP.'); return; }
    setError('');
    setIsLoading(true);
    try {
      const { uid } = await verifyOtpCode(verificationId, code);
      const exists = await userProfileExists(uid);
      if (exists) {
        onNavigate('Home');
      } else {
        onNavigate('CreateAccount', { uid, phone });
      }
    } catch (e: any) {
      setError(e.message || 'Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const maskedPhone = phone.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3');
  const timerLabel = seconds > 0
    ? `Resend code in ${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
    : null;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          {/* TOP BAR */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={onBack} style={styles.backBtn}>
              <ArrowLeft size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.topTitle}>Verification</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* GLOW CONTAINER */}
          <View style={styles.cardGlow}>
            <Text style={styles.title}>Verify your phone</Text>
            <Text style={styles.subtitle}>
              Enter the 6-digit code sent to{' '}
              <Text style={styles.phoneHighlight}>{maskedPhone}</Text>
            </Text>

            <OtpInputRow value={otp} onChange={setOtp} />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            {/* TIMER */}
            <View style={styles.timerRow}>
              <Clock size={14} color={COLORS.textMuted} />
              <Text style={styles.timerText}>
                {timerLabel || (
                  <Text onPress={handleResend} style={styles.resendLink}>Resend code now</Text>
                )}
              </Text>
            </View>
            {seconds > 0 && (
              <Text style={styles.timerCountdown}>
                {'Resend code in '}
                <Text style={{ color: COLORS.gold, fontWeight: '700' }}>
                  {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
                </Text>
              </Text>
            )}

            <Text style={styles.spamHint}>
              Didn't receive the code?{' '}
              <Text style={{ fontWeight: '700', color: COLORS.textPrimary }}>Check Spam</Text>
            </Text>
          </View>

          {/* CTA */}
          <View style={styles.ctaArea}>
            <TouchableOpacity style={styles.verifyBtn} onPress={handleVerify} disabled={isLoading}>
              {isLoading ? <ActivityIndicator color="#000" /> : <Text style={styles.verifyBtnText}>Verify & Proceed</Text>}
            </TouchableOpacity>
          </View>

          {/* BOTTOM ICONS */}
          <View style={styles.bottomIcons}>
            <View style={styles.iconItem}>
              <TouchableOpacity style={styles.iconCircle}><Shield size={20} color={COLORS.textMuted} /></TouchableOpacity>
              <Text style={styles.iconLabel}>SECURITY</Text>
            </View>
            <View style={styles.iconItem}>
              <TouchableOpacity style={styles.iconCircle}><HelpCircle size={20} color={COLORS.textMuted} /></TouchableOpacity>
              <Text style={styles.iconLabel}>HELP</Text>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, paddingBottom: 40 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { padding: 8 },
  topTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  cardGlow: {
    marginHorizontal: 20, marginTop: 16, backgroundColor: COLORS.white,
    borderRadius: 28, padding: 28,
    shadowColor: '#EAB308', shadowOpacity: 0.12, shadowRadius: 24, shadowOffset: { width: 0, height: 8 }, elevation: 6,
  },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 10 },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, lineHeight: 22 },
  phoneHighlight: { fontWeight: '800', color: COLORS.textPrimary },
  errorText: { color: '#EF4444', fontSize: 13, fontWeight: '600', textAlign: 'center', marginBottom: 8 },
  timerRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  timerText: { fontSize: 13, color: COLORS.textMuted },
  timerCountdown: { fontSize: 14, color: COLORS.textSecondary, fontWeight: '500', marginBottom: 12 },
  resendLink: { color: COLORS.gold, fontWeight: '700' },
  spamHint: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  ctaArea: { paddingHorizontal: 20, marginTop: 32 },
  verifyBtn: {
    backgroundColor: COLORS.gold, height: 58, borderRadius: 29, justifyContent: 'center', alignItems: 'center',
    shadowColor: COLORS.gold, shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 6,
  },
  verifyBtnText: { fontSize: 18, fontWeight: '800', color: '#000' },
  bottomIcons: { flexDirection: 'row', justifyContent: 'center', gap: 40, marginTop: 40 },
  iconItem: { alignItems: 'center', gap: 6 },
  iconCircle: { width: 52, height: 52, borderRadius: 26, borderWidth: 1.5, borderColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.white },
  iconLabel: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted, letterSpacing: 1 },
});
