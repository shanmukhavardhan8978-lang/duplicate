import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Mail, RefreshCw, ArrowLeft, CheckCircle } from 'lucide-react-native';
import { resendVerificationEmail, reloadAndCheckVerification, logoutUser } from '../../services/authService';

const COLORS = {
  gold: '#D4AF37',
  goldLight: '#FFFBEB',
  background: '#F8F8F8',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  white: '#FFFFFF',
  green: '#10B981',
};

interface EmailVerificationPendingScreenProps {
  onNavigate: (screen: string, params?: any) => void;
}

export default function EmailVerificationPendingScreen({ onNavigate }: EmailVerificationPendingScreenProps) {
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleCheckStatus = async () => {
    setIsCheckingStatus(true);
    setStatusMsg('');
    try {
      const verified = await reloadAndCheckVerification();
      if (verified) {
        onNavigate('Home');
      } else {
        setStatusMsg('Email not verified yet. Please check your inbox and click the link.');
      }
    } catch {
      setStatusMsg('Could not check verification status. Please try again.');
    } finally {
      setIsCheckingStatus(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    setStatusMsg('');
    try {
      await resendVerificationEmail();
      setStatusMsg('Verification email resent. Please check your inbox (and spam folder).');
    } catch (e: any) {
      const msg = e.code === 'auth/too-many-requests'
        ? 'Too many requests. Please wait a moment before trying again.'
        : 'Failed to resend email. Please try again.';
      setStatusMsg(msg);
    } finally {
      setIsResending(false);
    }
  };

  const handleBackToLogin = async () => {
    await logoutUser();
    onNavigate('Login');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* BACK */}
      <TouchableOpacity style={styles.backBtn} onPress={handleBackToLogin}>
        <ArrowLeft size={22} color={COLORS.textPrimary} />
      </TouchableOpacity>

      <View style={styles.container}>

        {/* ICON */}
        <View style={styles.iconWrap}>
          <Mail size={48} color={COLORS.gold} strokeWidth={1.5} />
        </View>

        {/* TITLE */}
        <Text style={styles.title}>Verify your email</Text>
        <Text style={styles.subtitle}>
          We've sent a verification link to your email address.{'\n'}
          Open your inbox and click the link to activate your account.
        </Text>

        {/* TIP */}
        <View style={styles.tipBox}>
          <CheckCircle size={14} color={COLORS.green} />
          <Text style={styles.tipText}>Check your spam folder if you don't see it within a minute.</Text>
        </View>

        {/* STATUS MESSAGE */}
        {statusMsg ? (
          <Text style={[
            styles.statusMsg,
            statusMsg.includes('resent') || statusMsg.includes('verified') ? styles.statusSuccess : styles.statusError
          ]}>
            {statusMsg}
          </Text>
        ) : null}

        {/* ACTIONS */}
        <View style={styles.actions}>
          {/* Check Status */}
          <TouchableOpacity style={styles.primaryBtn} onPress={handleCheckStatus} disabled={isCheckingStatus}>
            {isCheckingStatus ? (
              <ActivityIndicator color="#1A1000" />
            ) : (
              <>
                <RefreshCw size={18} color="#1A1000" strokeWidth={2.5} />
                <Text style={styles.primaryBtnText}>I've verified — Continue</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Resend */}
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleResend} disabled={isResending}>
            {isResending ? (
              <ActivityIndicator color={COLORS.gold} />
            ) : (
              <Text style={styles.secondaryBtnText}>Resend Verification Email</Text>
            )}
          </TouchableOpacity>

          {/* Back to Login */}
          <TouchableOpacity style={styles.ghostBtn} onPress={handleBackToLogin}>
            <Text style={styles.ghostBtnText}>Back to Login</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  backBtn: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4, alignSelf: 'flex-start' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, paddingBottom: 60 },
  iconWrap: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.goldLight,
    justifyContent: 'center', alignItems: 'center', marginBottom: 28,
    shadowColor: COLORS.gold, shadowOpacity: 0.15, shadowRadius: 20, elevation: 4,
  },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 14 },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: 20 },
  tipBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#ECFDF5', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 24,
  },
  tipText: { fontSize: 13, color: '#065F46', fontWeight: '500', flex: 1 },
  statusMsg: { fontSize: 13, fontWeight: '600', textAlign: 'center', marginBottom: 20, paddingHorizontal: 8 },
  statusSuccess: { color: COLORS.green },
  statusError: { color: '#DC2626' },
  actions: { width: '100%', gap: 12 },
  primaryBtn: {
    backgroundColor: COLORS.gold, height: 56, borderRadius: 28,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    shadowColor: COLORS.gold, shadowOpacity: 0.35, shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }, elevation: 5,
  },
  primaryBtnText: { fontSize: 16, fontWeight: '800', color: '#1A1000' },
  secondaryBtn: {
    height: 52, borderRadius: 26, borderWidth: 1.5, borderColor: COLORS.gold,
    justifyContent: 'center', alignItems: 'center',
  },
  secondaryBtnText: { fontSize: 15, fontWeight: '700', color: COLORS.gold },
  ghostBtn: { height: 44, justifyContent: 'center', alignItems: 'center' },
  ghostBtnText: { fontSize: 14, fontWeight: '700', color: COLORS.textMuted },
});
