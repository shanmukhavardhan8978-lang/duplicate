import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import AuthInput from '../../components/auth/AuthInput';
import BrandLogoBlock from '../../components/auth/BrandLogoBlock';
import { loginWithEmail, resetPassword, reloadAndCheckVerification, demoLogin } from '../../services/authService';

const COLORS = {
  gold: '#D4AF37',
  background: '#F8F8F8',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
};

interface LoginScreenProps {
  onNavigate: (screen: string, params?: any) => void;
  onBack?: () => void;
}

export default function LoginScreen({ onNavigate }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email.trim()) { setError('Please enter your email address.'); return; }
    if (!password) { setError('Please enter your password.'); return; }
    setError('');
    setIsLoading(true);
    try {
      await loginWithEmail(email.trim(), password);
      // Check if email is verified
      const verified = await reloadAndCheckVerification();
      if (!verified) {
        setError('Your email is not verified. Check your inbox or resend from the verification screen.');
        onNavigate('EmailVerificationPending');
        return;
      }
      onNavigate('Home');
    } catch (e: any) {
      const msg =
        e.code === 'auth/invalid-credential' || e.code === 'auth/wrong-password'
          ? 'Invalid email or password. Please try again.'
          : e.code === 'auth/user-not-found'
          ? 'No account found with this email.'
          : e.code === 'auth/too-many-requests'
          ? 'Too many failed attempts. Please try again later.'
          : 'Login failed. Please check your connection and try again.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Reset Password', 'Please enter your email address first.');
      return;
    }
    try {
      await resetPassword(email.trim());
      Alert.alert('Email Sent', 'Check your inbox for a password reset link.');
    } catch {
      Alert.alert('Error', 'Failed to send reset email. Please try again.');
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    setIsDemoLoading(true);
    try {
      await demoLogin();
      onNavigate('Home');
    } catch {
      setError('Demo login failed. Please try again.');
    } finally {
      setIsDemoLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          <View style={styles.header}>
            <Text style={styles.brandText}>SILVRA</Text>
          </View>

          <View style={styles.heroArea}>
            <BrandLogoBlock size={90} />
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Login to your account to continue</Text>
          </View>

          <View style={styles.formArea}>
            {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

            <AuthInput
              label="Email Address / Phone Number"
              placeholder="name@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={(t) => { setEmail(t); setError(''); }}
            />
            <AuthInput
              label="Password"
              placeholder="••••••••"
              secureTextEntry
              value={password}
              onChangeText={(t) => { setPassword(t); setError(''); }}
            />

            <TouchableOpacity style={styles.forgotBtn} onPress={handleForgotPassword}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.loginBtn, (!email || !password) && { opacity: 0.6 }]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading
                ? <ActivityIndicator color="#000" />
                : <Text style={styles.loginBtnText}>Login</Text>
              }
            </TouchableOpacity>
          </View>

          {/* DEMO LOGIN */}
          <View style={styles.demoArea}>
            <TouchableOpacity
              style={styles.demoBtn}
              onPress={handleDemoLogin}
              disabled={isDemoLoading || isLoading}
            >
              {isDemoLoading
                ? <ActivityIndicator color={COLORS.gold} size="small" />
                : <Text style={styles.demoBtnText}>⚡  Continue with Demo</Text>
              }
            </TouchableOpacity>
            <Text style={styles.demoHint}>Try the app instantly — no signup required</Text>
          </View>

          <View style={styles.signupRow}>
            <Text style={styles.signupText}>Don't have an account?  </Text>
            <TouchableOpacity onPress={() => onNavigate('CreateAccount')}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, paddingBottom: 40 },
  header: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 8 },
  brandText: { fontSize: 16, fontWeight: '900', letterSpacing: 3, color: COLORS.textPrimary },
  heroArea: { alignItems: 'center', paddingTop: 40, paddingBottom: 36, paddingHorizontal: 32 },
  title: { fontSize: 32, fontWeight: '800', color: COLORS.textPrimary, marginTop: 22, textAlign: 'center' },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, marginTop: 8, textAlign: 'center' },
  formArea: { paddingHorizontal: 24 },
  errorBanner: {
    backgroundColor: '#FEF2F2', borderRadius: 12, padding: 14,
    color: '#DC2626', fontSize: 14, fontWeight: '500', marginBottom: 20, textAlign: 'center',
  },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: 24, marginTop: -8 },
  forgotText: { color: COLORS.gold, fontSize: 14, fontWeight: '700' },
  loginBtn: {
    backgroundColor: COLORS.gold, height: 58, borderRadius: 29,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: COLORS.gold, shadowOpacity: 0.4, shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 }, elevation: 6,
  },
  loginBtnText: { fontSize: 18, fontWeight: '800', color: '#1A1000' },
  demoArea: { paddingHorizontal: 24, marginTop: 16, alignItems: 'center' },
  demoBtn: {
    width: '100%', height: 54, borderRadius: 27,
    borderWidth: 1.5, borderColor: '#E5E7EB',
    backgroundColor: '#FFFBEB',
    justifyContent: 'center', alignItems: 'center',
  },
  demoBtnText: { fontSize: 16, fontWeight: '700', color: '#92400E' },
  demoHint: { fontSize: 12, color: COLORS.textMuted, marginTop: 8, textAlign: 'center' },
  signupRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 28 },
  signupText: { fontSize: 15, color: COLORS.textSecondary },
  signupLink: { fontSize: 15, fontWeight: '800', color: COLORS.gold },
});
