import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import BrandLogoBlock from '../../components/auth/BrandLogoBlock';
import { sendOtpToPhone } from '../../services/authService';

const COLORS = {
  gold: '#D4AF37',
  goldLight: '#FEF9C3',
  background: '#F8F8F8',
  card: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  border: '#E5E7EB',
  green: '#10B981',
};

interface PhoneEntryScreenProps {
  onNavigate: (screen: string, params?: any) => void;
  onBack?: () => void;
}

export default function PhoneEntryScreen({ onNavigate }: PhoneEntryScreenProps) {
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const isValid = phone.length === 10 && /^\d+$/.test(phone);

  const handleContinue = async () => {
    if (!isValid) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      const fullPhone = '+91' + phone;
      const { verificationId } = await sendOtpToPhone(fullPhone);
      onNavigate('OtpVerification', { phone: fullPhone, verificationId });
    } catch (e: any) {
      setError(e.message || 'Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.brandText}>SILVRA</Text>
          </View>

          {/* HERO */}
          <View style={styles.heroArea}>
            <BrandLogoBlock size={90} />
            <Text style={styles.title}>Secure access to your{'\n'}investments</Text>
            <Text style={styles.subtitle}>Institutional grade security for your digital assets</Text>
          </View>

          {/* PHONE CARD */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>MOBILE NUMBER</Text>
            <View style={styles.phoneRow}>
              <View style={styles.codeBox}>
                <Text style={styles.codeText}>+91</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="Enter 10 digit number"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="number-pad"
                maxLength={10}
                value={phone}
                onChangeText={(t) => { setPhone(t); setError(''); }}
              />
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity
              style={[styles.ctaBtn, !isValid && styles.ctaBtnDisabled]}
              onPress={handleContinue}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text style={styles.ctaBtnText}>Continue with OTP  →</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* TRUST LINE */}
          <View style={styles.trustRow}>
            <ShieldCheck size={16} color={COLORS.green} />
            <Text style={styles.trustText}>100% secure & encrypted institutional custody</Text>
          </View>

          {/* FOOTER */}
          <View style={styles.footerArea}>
            <Text style={styles.footerCopy}>© 2024 The Digital Vault. Secure Institutional Grade Encryption.</Text>
            <View style={styles.footerLinks}>
              <TouchableOpacity><Text style={styles.footerLink}>PRIVACY POLICY</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.footerLink}>TERMS OF GOLD</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.footerLink}>GUARANTEE</Text></TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => onNavigate('Login')} style={{ marginTop: 12 }}>
              <Text style={styles.loginLink}>Already have an account? <Text style={styles.loginLinkAccent}>Sign In</Text></Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, paddingBottom: 32 },
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 },
  brandText: { fontSize: 16, fontWeight: '900', letterSpacing: 3, color: COLORS.textPrimary },
  heroArea: { alignItems: 'center', paddingTop: 40, paddingBottom: 32, paddingHorizontal: 32 },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.textPrimary, textAlign: 'center', marginTop: 24, lineHeight: 36 },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', marginTop: 10, lineHeight: 22 },
  card: {
    marginHorizontal: 20, backgroundColor: COLORS.card, borderRadius: 24, padding: 24,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 16, shadowOffset: { width: 0, height: 4 }, elevation: 4,
  },
  cardLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: COLORS.textMuted, marginBottom: 12 },
  phoneRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 14, overflow: 'hidden', marginBottom: 16 },
  codeBox: { paddingHorizontal: 16, paddingVertical: 16, backgroundColor: '#F3F4F6', borderRightWidth: 1.5, borderRightColor: COLORS.border },
  codeText: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  phoneInput: { flex: 1, paddingHorizontal: 16, fontSize: 16, color: COLORS.textPrimary, height: 54, fontWeight: '500' },
  errorText: { color: '#EF4444', fontSize: 13, marginBottom: 8, fontWeight: '500' },
  ctaBtn: {
    backgroundColor: COLORS.gold, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center',
    shadowColor: COLORS.gold, shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 6,
  },
  ctaBtnDisabled: { opacity: 0.6 },
  ctaBtnText: { fontSize: 17, fontWeight: '800', color: '#000' },
  trustRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 28, gap: 8 },
  trustText: { fontSize: 13, fontWeight: '600', color: COLORS.green },
  footerArea: { alignItems: 'center', paddingHorizontal: 24, marginTop: 40 },
  footerCopy: { fontSize: 11, color: COLORS.textMuted, textAlign: 'center' },
  footerLinks: { flexDirection: 'row', gap: 16, marginTop: 10 },
  footerLink: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted, letterSpacing: 0.5 },
  loginLink: { fontSize: 14, color: COLORS.textSecondary },
  loginLinkAccent: { color: COLORS.gold, fontWeight: '700' },
});
