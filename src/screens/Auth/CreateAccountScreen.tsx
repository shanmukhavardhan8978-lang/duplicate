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
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import AuthInput from '../../components/auth/AuthInput';
import { registerWithEmail } from '../../services/authService';
import { createUserProfile } from '../../services/userService';

const COLORS = {
  gold: '#D4AF37',
  background: '#F8F8F8',
  card: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
};

interface CreateAccountScreenProps {
  onNavigate: (screen: string, params?: any) => void;
  onBack?: () => void;
  route?: { params?: any };
}

export default function CreateAccountScreen({ onNavigate, onBack }: CreateAccountScreenProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async () => {
    if (!fullName.trim()) { setError('Please enter your full name.'); return; }
    if (!email.trim()) { setError('Please enter your email address.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    setError('');
    setIsLoading(true);
    try {
      // registerWithEmail now auto-sends verification email
      const user = await registerWithEmail(email.trim(), password);
      await createUserProfile(user.uid, {
        fullName: fullName.trim(),
        email: email.trim(),
        authProvider: 'email',
      });
      // Go to verification pending — don't enter home until email is confirmed
      onNavigate('EmailVerificationPending');
    } catch (e: any) {
      const msg =
        e.code === 'auth/email-already-in-use'
          ? 'An account with this email already exists. Please sign in.'
          : e.code === 'auth/weak-password'
          ? 'Password is too weak. Use at least 6 characters.'
          : e.code === 'auth/invalid-email'
          ? 'Please enter a valid email address.'
          : 'Account creation failed. Please try again.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          <View style={styles.topBar}>
            <TouchableOpacity onPress={onBack} style={styles.backBtn}>
              <ArrowLeft size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.brandText}>SILVRA</Text>
            <View style={{ width: 40 }} />
          </View>

          <View style={styles.titleArea}>
            <Text style={styles.title}>Create your account</Text>
            <Text style={styles.subtitle}>Fill in your details to get started with SILVRA</Text>
          </View>

          <View style={styles.card}>
            {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

            <AuthInput
              label="Full Name"
              placeholder="Your full name"
              value={fullName}
              onChangeText={(t) => { setFullName(t); setError(''); }}
              autoCapitalize="words"
            />
            <AuthInput
              label="Email Address"
              placeholder="name@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={(t) => { setEmail(t); setError(''); }}
            />
            <AuthInput
              label="Password"
              placeholder="Minimum 6 characters"
              secureTextEntry
              value={password}
              onChangeText={(t) => { setPassword(t); setError(''); }}
            />
            <AuthInput
              label="Confirm Password"
              placeholder="Re-enter your password"
              secureTextEntry
              value={confirmPassword}
              onChangeText={(t) => { setConfirmPassword(t); setError(''); }}
            />
          </View>

          <View style={styles.ctaArea}>
            <TouchableOpacity
              style={[styles.createBtn, (!fullName || !email || !password || !confirmPassword) && { opacity: 0.6 }]}
              onPress={handleCreate}
              disabled={isLoading}
            >
              {isLoading
                ? <ActivityIndicator color="#1A1000" />
                : <Text style={styles.createBtnText}>Create Account</Text>
              }
            </TouchableOpacity>

            <Text style={styles.terms}>
              By creating an account you agree to our{' '}
              <Text style={styles.termsLink}>Terms of Service</Text>{' '}and{' '}
              <Text style={styles.termsLink}>Privacy Policy</Text>
            </Text>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>Already have an account?  </Text>
              <TouchableOpacity onPress={onBack}>
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, paddingBottom: 48 },
  topBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4,
  },
  backBtn: { padding: 8 },
  brandText: { fontSize: 16, fontWeight: '900', letterSpacing: 3, color: COLORS.textPrimary },
  titleArea: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.textPrimary },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, marginTop: 6, lineHeight: 22 },
  card: {
    marginHorizontal: 20, backgroundColor: COLORS.card, borderRadius: 24, padding: 24,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 }, elevation: 3, marginBottom: 20,
  },
  errorBanner: {
    backgroundColor: '#FEF2F2', borderRadius: 12, padding: 12,
    color: '#DC2626', fontSize: 13, fontWeight: '600', marginBottom: 16, textAlign: 'center',
  },
  ctaArea: { paddingHorizontal: 20 },
  createBtn: {
    backgroundColor: COLORS.gold, height: 58, borderRadius: 29,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: COLORS.gold, shadowOpacity: 0.35, shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 }, elevation: 6, marginBottom: 16,
  },
  createBtnText: { fontSize: 18, fontWeight: '800', color: '#1A1000' },
  terms: { fontSize: 13, color: COLORS.textMuted, textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  termsLink: { color: COLORS.gold, fontWeight: '700' },
  loginRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  loginText: { fontSize: 15, color: COLORS.textSecondary },
  loginLink: { fontSize: 15, fontWeight: '800', color: COLORS.gold },
});
