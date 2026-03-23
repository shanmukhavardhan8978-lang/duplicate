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
  Alert,
} from 'react-native';
import { ShieldCheck, CheckSquare, Square, Pencil } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';
import { submitKyc } from '../../services/kycService';
import { KycReviewPayload } from '../../types/kyc';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  goldLight: '#FEF9C3',
  green: '#10B981',
  border: '#EAECF0',
  muted: '#9CA3AF',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
}

export default function ReviewSubmitScreen({ onBack, onNavigate }: Props) {
  const [consent1, setConsent1] = useState(false);
  const [consent2, setConsent2] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!consent1 || !consent2) {
      Alert.alert('Consent Required', 'Please accept both declarations to submit your KYC.');
      return;
    }

    try {
      setLoading(true);
      const payload: KycReviewPayload = {
        method: 'MANUAL',
        panVerified: true,
        aadhaarVerified: true,
        bankVerified: true,
        personalDetailsCompleted: true,
        selfieCaptured: true,
      };
      // demo-uid is used for demo
      await submitKyc('demo-uid', payload);
      onNavigate?.('KycSubmittedStatus');
    } catch (e: any) {
      Alert.alert('Submission Failed', e?.message || 'Could not submit your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader onBack={onBack} title="Review Details" showProgress={false} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Final Review</Text>
        <Text style={styles.subtitle}>
          Please verify your details before final submission. These cannot be changed easily later.
        </Text>

        <View style={styles.summaryCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>IDENTITY DATA</Text>
            <TouchableOpacity style={styles.editBtn}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Full Name</Text>
            <Text style={styles.dataValue}>JELIL AJAO</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>PAN Number</Text>
            <Text style={styles.dataValue}>ABCDE1234Z</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Date of Birth</Text>
            <Text style={styles.dataValue}>01/10/1990</Text>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>LINKED BANK ACCOUNT</Text>
            <TouchableOpacity style={styles.editBtn}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Account Number</Text>
            <Text style={styles.dataValue}>•••• •••• •••• 8821</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>IFSC Code</Text>
            <Text style={styles.dataValue}>CHASUS33XXX</Text>
          </View>
        </View>

        <View style={styles.consentBlock}>
          <TouchableOpacity style={styles.consentRow} onPress={() => setConsent1(!consent1)} activeOpacity={0.7}>
            {consent1 ? <CheckSquare size={20} color={C.gold} /> : <Square size={20} color={C.muted} />}
            <Text style={styles.consentText}>
              I confirm that the details provided are true and belong to me.
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.consentRow} onPress={() => setConsent2(!consent2)} activeOpacity={0.7}>
            {consent2 ? <CheckSquare size={20} color={C.gold} /> : <Square size={20} color={C.muted} />}
            <Text style={styles.consentText}>
              I authorize Silvara to verify my PAN and Bank records with third parties for compliance.
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.secureCardRow}>
          <ShieldCheck size={16} color={C.secondary} />
          <Text style={styles.secureRowText}>Protected by 256-bit AES Encryption</Text>
        </View>

        <TouchableOpacity 
          style={[styles.goldBtn, (!consent1 || !consent2) && styles.btnDisabled]} 
          activeOpacity={0.85}
          disabled={!consent1 || !consent2 || loading}
          onPress={handleSubmit}
        >
          {loading ? (
            <ActivityIndicator color={C.primary} />
          ) : (
            <Text style={styles.goldBtnText}>Submit KYC</Text>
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

  summaryCard: {
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    paddingBottom: 12,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: C.muted,
    letterSpacing: 1.2,
  },
  editBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  editText: {
    fontSize: 13,
    fontWeight: '700',
    color: C.goldDark,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dataLabel: {
    fontSize: 14,
    color: C.secondary,
    fontWeight: '500',
  },
  dataValue: {
    fontSize: 14,
    color: C.primary,
    fontWeight: '700',
  },

  consentBlock: {
    marginTop: 10,
    gap: 16,
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  consentText: {
    flex: 1,
    fontSize: 13,
    color: C.secondary,
    lineHeight: 20,
  },

  footer: {
    paddingHorizontal: 20,
    paddingBottom: 34,
    paddingTop: 16,
    backgroundColor: C.bg,
  },
  secureCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  secureRowText: {
    fontSize: 12,
    color: C.muted,
    fontWeight: '600',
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
