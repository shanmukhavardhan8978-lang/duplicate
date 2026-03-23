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
import { ShieldCheck, Hash, Globe, Building } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';
import { verifyBankDetails } from '../../services/kycService';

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
  onNavigate?: (screen: string) => void;
}

export default function BankVerificationScreen({ onBack, onNavigate }: Props) {
  const [account, setAccount] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!account.trim() || !ifsc.trim()) return;

    try {
      setLoading(true);
      await verifyBankDetails({ account, ifsc });
      onNavigate?.('ReviewSubmit');
    } catch (e: any) {
      Alert.alert('Verification Failed', e?.message || 'Could not verify bank details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={6} totalSteps={6} onBack={onBack} title="Verify Bank" />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Link Bank Account</Text>
        <Text style={styles.subtitle}>
          We will verify this account by depositing a small test amount (e.g. ₹1.00). This account will be used for all future withdrawals.
        </Text>

        <View style={styles.formCard}>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Account Number</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Enter account number"
                placeholderTextColor={C.muted}
                value={account}
                onChangeText={setAccount}
                keyboardType="number-pad"
              />
              <Hash size={18} color={C.muted} />
            </View>
          </View>

          <View style={styles.fieldSep} />

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>IFSC / SWIFT Code</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="e.g. CHASUS33XXX"
                placeholderTextColor={C.muted}
                value={ifsc}
                onChangeText={t => setIfsc(t.toUpperCase())}
                autoCapitalize="characters"
              />
              <Globe size={18} color={C.muted} />
            </View>
          </View>
        </View>

        <View style={styles.secureCard}>
          <Building size={20} color={C.goldDark} style={{ marginTop: 2 }} />
          <Text style={styles.secureText}>
            Payments are securely routed through institutional banking gateways. Silvara does not have direct access to your corporate bank login.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.goldBtn, (!account || !ifsc) && styles.btnDisabled]} 
          activeOpacity={0.85}
          disabled={!account || !ifsc || loading}
          onPress={handleVerify}
        >
          {loading ? (
            <ActivityIndicator color={C.primary} />
          ) : (
            <Text style={styles.goldBtnText}>Verify Bank Account</Text>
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
    marginBottom: 24,
  },

  formCard: {
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 24,
  },
  fieldGroup: {},
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: C.secondary,
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 14,
    height: 52,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: C.primary,
    fontWeight: '500',
  },
  fieldSep: { height: 20 },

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
