import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  ArrowLeft,
  Building,
  Pencil,
  Shield,
  User,
  Hash,
  Globe,
  ArrowRight,
} from 'lucide-react-native';
import { getUserBankDetails, updateUserBankDetails } from '../../services/userService';
import { UserBankDetails } from '../../types/bank';

// ─── Design Tokens ────────────────────────────────────────────────────────────
const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  muted: '#9CA3AF',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  goldLight: '#FEF9C3',
  border: '#EAECF0',
  inputBg: '#F8F9FB',
  green: '#10B981',
  greenLight: '#D1FAE5',
};

// ─── Shared Input ─────────────────────────────────────────────────────────────
interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  keyboardType?: any;
  autoCapitalize?: any;
}

const InputField = ({ label, value, onChangeText, placeholder, icon, keyboardType, autoCapitalize }: InputFieldProps) => (
  <View style={styles.fieldGroup}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <View style={styles.inputRow}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? ''}
        placeholderTextColor={C.muted}
        style={styles.input}
        keyboardType={keyboardType ?? 'default'}
        autoCapitalize={autoCapitalize ?? 'words'}
        autoCorrect={false}
      />
      {icon && <View style={styles.inputIcon}>{icon}</View>}
    </View>
  </View>
);

// ─── Saved Bank Summary Card ──────────────────────────────────────────────────
const BankSummaryCard = ({ details }: { details: UserBankDetails | null }) => {
  if (!details) return null;

  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryTop}>
        <View style={styles.summaryIconBox}>
          <Building size={20} color={C.goldDark} strokeWidth={2} />
        </View>
        <View style={styles.summaryBankInfo}>
          <Text style={styles.summaryBankName}>{details.bankName}</Text>
          <Text style={styles.summaryAccountType}>{details.accountType}</Text>
        </View>
        <TouchableOpacity style={styles.summaryEditBtn} activeOpacity={0.7}>
          <Pencil size={15} color={C.secondary} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <Text style={styles.summaryAcctLabel}>ACCOUNT NUMBER</Text>
      <Text style={styles.summaryAcctNumber}>{details.accountNumberMasked}</Text>
    </View>
  );
};

// ─── Main Screen ──────────────────────────────────────────────────────────────
interface Props {
  onBack?: () => void;
}

export default function BankDetailsScreen({ onBack }: Props) {
  const [details, setDetails] = useState<UserBankDetails | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [account, setAccount] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [bank, setBank] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadBankDetails();
  }, []);

  const loadBankDetails = async () => {
    try {
      const data = await getUserBankDetails();
      setDetails(data);
      setName(data.accountHolderName);
      setAccount(data.accountNumberRaw || '');
      setIfsc(data.ifscOrSwift || '');
      setBank(data.bankName);
    } catch (e) {
      console.error('Failed to load bank details', e);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !account.trim() || !ifsc.trim() || !bank.trim()) {
      Alert.alert('Missing Fields', 'Please fill in all bank details.');
      return;
    }
    try {
      setSaving(true);
      await updateUserBankDetails({
        accountHolderName: name.trim(),
        accountNumberRaw: account.trim(),
        // Simple mock masking logic for demonstration
        accountNumberMasked: account.length >= 4 
          ? `• • • •   • • • •   ${account.slice(-4)}`
          : account,
        ifscOrSwift: ifsc.trim().toUpperCase(),
        bankName: bank.trim(),
      });
      Alert.alert('Details Saved', 'Your banking information has been securely updated.', [
        { text: 'OK', onPress: onBack }
      ]);
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Could not save details. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={onBack} activeOpacity={0.7}>
          <ArrowLeft size={20} color={C.secondary} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bank Details</Text>
        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
          <Building size={18} color={C.gold} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
      <View style={styles.divider} />

      {loading ? (
        <View style={styles.loaderArea}>
          <ActivityIndicator size="large" color={C.gold} />
        </View>
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Status Row */}
          <View style={styles.statusRow}>
            <Text style={styles.statusLeft}>SAVED BANK ACCOUNT</Text>
            {details?.isActive && (
              <Text style={styles.statusRight}>ACTIVE</Text>
            )}
          </View>

          {/* Bank Summary Card */}
          <BankSummaryCard details={details} />

          {/* Content Title Area */}
          <View style={styles.titleBlock}>
            <Text style={styles.titleHeading}>Update Details</Text>
            <Text style={styles.titleSub}>
              Enter your banking information to ensure secure fund transfers and vault settlements.
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.formCard}>
            <InputField
              label="Account Holder Name"
              value={name}
              onChangeText={setName}
              placeholder="Full name as per bank"
              icon={<User size={18} color={C.muted} strokeWidth={2} />}
            />
            <View style={styles.fieldSep} />
            <InputField
              label="Account Number"
              value={account}
              onChangeText={setAccount}
              placeholder="Your checking/savings account number"
              icon={<Hash size={18} color={C.muted} strokeWidth={2} />}
              keyboardType="number-pad"
            />
            <View style={styles.fieldSep} />
            <InputField
              label="IFSC / SWIFT Code"
              value={ifsc}
              onChangeText={setIfsc}
              placeholder="e.g. CHASUS33XXX"
              icon={<Globe size={18} color={C.muted} strokeWidth={2} />}
              autoCapitalize="characters"
            />
            <View style={styles.fieldSep} />
            <InputField
              label="Bank Name"
              value={bank}
              onChangeText={setBank}
              placeholder="e.g. Chase Manhattan Bank"
              icon={<Building size={18} color={C.muted} strokeWidth={2} />}
            />
          </View>

          {/* Security Info Card */}
          <View style={styles.securityCard}>
            <Shield size={20} color={C.goldDark} strokeWidth={2} />
            <Text style={styles.securityText}>
              Silvara uses bank-level encryption (AES-256) to protect your financial data. Your account numbers are never stored in plain text and are only used for settlement purposes.
            </Text>
          </View>

          {/* Primary CTA */}
          <TouchableOpacity
            style={styles.goldBtn}
            onPress={handleSave}
            activeOpacity={0.85}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color={C.primary} />
            ) : (
              <>
                <Text style={styles.goldBtnText}>Save Bank Details</Text>
                <ArrowRight size={18} color={C.primary} strokeWidth={2.5} style={{ marginLeft: 6 }} />
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: C.white,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: C.primary,
  },
  divider: { height: 1, backgroundColor: C.border },
  
  loaderArea: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { padding: 20, paddingBottom: 60 },

  // Status Row
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusLeft: {
    fontSize: 11,
    fontWeight: '700',
    color: C.muted,
    letterSpacing: 1.2,
  },
  statusRight: {
    fontSize: 11,
    fontWeight: '800',
    color: C.goldDark,
    letterSpacing: 0.8,
  },

  // Summary Card
  summaryCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    marginBottom: 28,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  summaryIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: C.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  summaryBankInfo: { flex: 1 },
  summaryBankName: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
    marginBottom: 2,
  },
  summaryAccountType: {
    fontSize: 13,
    color: C.secondary,
    fontWeight: '500',
  },
  summaryEditBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F1F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryAcctLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: C.muted,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  summaryAcctNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: 2,
  },

  // Title Block
  titleBlock: { marginBottom: 20 },
  titleHeading: {
    fontSize: 26,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.4,
    marginBottom: 10,
  },
  titleSub: {
    fontSize: 14,
    color: C.secondary,
    lineHeight: 21,
    fontWeight: '400',
  },

  // Form Card
  formCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 20,
  },
  fieldGroup: {},
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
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
  inputIcon: { marginLeft: 8 },
  fieldSep: { height: 16 },

  // Security Card
  securityCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8FAFC', // very soft blue-grey
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
    marginBottom: 24,
  },
  securityText: {
    flex: 1,
    fontSize: 12,
    color: C.secondary,
    lineHeight: 18,
    fontWeight: '500',
    marginTop: 2,
  },

  // CTA
  goldBtn: {
    flexDirection: 'row',
    backgroundColor: C.gold,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: C.gold,
    shadowOpacity: 0.28,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
});
