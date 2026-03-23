import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { ChevronDown, ShieldCheck } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';
import { savePersonalDetails } from '../../services/kycService';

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

// Reusable Select Dropdown Lookalike
const SelectField = ({ label, value, placeholder }: { label: string; value: string; placeholder: string }) => (
  <View style={styles.fieldGroup}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <TouchableOpacity style={styles.selectRow} activeOpacity={0.7}>
      <Text style={[styles.selectText, !value && styles.selectPlaceholder]}>
        {value || placeholder}
      </Text>
      <ChevronDown size={18} color={C.secondary} />
    </TouchableOpacity>
  </View>
);

export default function PersonalDetailsScreen({ onBack, onNavigate }: Props) {
  const [gender, setGender] = useState('Male');
  const [occupation, setOccupation] = useState('Salaried / Professional');
  const [maritalStatus, setMaritalStatus] = useState('Single');
  
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    try {
      setLoading(true);
      await savePersonalDetails({ gender, occupation, maritalStatus });
      onNavigate?.('SelfieCapture');
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={4} totalSteps={6} onBack={onBack} title="Personal Details" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Tell us about yourself</Text>
        <Text style={styles.subtitle}>
          This data helps us personalize your investment limits and stay compliant.
        </Text>

        <View style={styles.formCard}>
          <View style={styles.lockedField}>
            <Text style={styles.fieldLabel}>Full Name (from PAN)</Text>
            <Text style={styles.lockedValue}>JELIL AJAO</Text>
          </View>
          
          <View style={styles.lockedField}>
            <Text style={styles.fieldLabel}>Date of Birth (from PAN)</Text>
            <Text style={styles.lockedValue}>01/10/1990</Text>
          </View>

          <View style={styles.fieldSep} />

          {/* Simple mock selects for demo purposes */}
          <View style={styles.row}>
            <TouchableOpacity style={styles.chipActive}>
              <Text style={styles.chipTextActive}>Male</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.chipInactive}>
              <Text style={styles.chipTextInactive}>Female</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.chipInactive}>
              <Text style={styles.chipTextInactive}>Other</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.fieldSep} />

          <SelectField label="Occupation" value={occupation} placeholder="Select occupation" />
          
          <View style={styles.fieldSep} />

          <SelectField label="Marital Status" value={maritalStatus} placeholder="Select marital status" />
        </View>

        <View style={styles.secureCard}>
          <ShieldCheck size={20} color={C.goldDark} />
          <Text style={styles.secureText}>
            Used only for identity verification and risk profiling assessment required by SEBI.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.goldBtn} 
          activeOpacity={0.85}
          disabled={loading}
          onPress={handleContinue}
        >
          {loading ? (
            <ActivityIndicator color={C.primary} />
          ) : (
            <Text style={styles.goldBtnText}>Continue</Text>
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
  lockedField: { marginBottom: 16 },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: C.secondary,
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  lockedValue: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
    backgroundColor: '#F1F3F5',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
  },

  row: { flexDirection: 'row', gap: 10 },
  chipActive: {
    flex: 1,
    backgroundColor: '#FEF9C3',
    borderWidth: 1,
    borderColor: C.gold,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  chipInactive: {
    flex: 1,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  chipTextActive: { fontSize: 13, fontWeight: '700', color: C.goldDark },
  chipTextInactive: { fontSize: 13, fontWeight: '600', color: C.secondary },

  selectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: C.inputBg,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 16,
    height: 52,
    borderRadius: 12,
  },
  selectText: {
    fontSize: 15,
    color: C.primary,
    fontWeight: '500',
  },
  selectPlaceholder: {
    color: C.muted,
  },

  fieldGroup: {},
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
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
});
