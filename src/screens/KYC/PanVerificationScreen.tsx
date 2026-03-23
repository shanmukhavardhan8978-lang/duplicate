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
  ActivityIndicator,
  Alert,
} from 'react-native';
import { ShieldCheck, Hash } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';
import { verifyPan } from '../../services/kycService';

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
  onNavigate?: (screen: string, params?: any) => void;
}

export default function PanVerificationScreen({ onBack, onNavigate }: Props) {
  const [pan, setPan] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (pan.length !== 10) return;
    
    try {
      setLoading(true);
      const result = await verifyPan(pan);
      onNavigate?.('PanConfirmation', { panData: result });
    } catch (e: any) {
      Alert.alert('Verification Failed', e?.message || 'Invalid PAN');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={3} totalSteps={6} onBack={onBack} title="Verify PAN" />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Confirm Tax Compliance</Text>
        <Text style={styles.subtitle}>
          Enter your 10-digit PAN (Permanent Account Number) to verify your tax identity.
        </Text>

        <View style={styles.inputContainer}>
          <Hash size={20} color={C.muted} style={{ marginRight: 12 }} />
          <TextInput
            style={styles.input}
            placeholder="e.g. ABCDE1234Z"
            placeholderTextColor={C.muted}
            value={pan}
            onChangeText={t => setPan(t.toUpperCase())}
            maxLength={10}
            autoCapitalize="characters"
          />
        </View>

        <View style={styles.secureCard}>
          <ShieldCheck size={20} color={C.goldDark} />
          <Text style={styles.secureText}>
            Required by law to track large transactions. Silvara keeps this data heavily encrypted.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.goldBtn, pan.length !== 10 && styles.btnDisabled]} 
          activeOpacity={0.85}
          disabled={pan.length !== 10 || loading}
          onPress={handleVerify}
        >
          {loading ? (
            <ActivityIndicator color={C.primary} />
          ) : (
            <Text style={styles.goldBtnText}>Verify PAN</Text>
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

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    height: 58,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: C.primary,
    letterSpacing: 2,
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
