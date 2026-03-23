import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { ShieldCheck, CheckCircle2 } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';
import { PanVerificationResult } from '../../types/kyc';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  goldLight: '#FEF9C3',
  green: '#10B981',
  greenLight: '#D1FAE5',
  border: '#EAECF0',
  muted: '#9CA3AF',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
  route?: any;
}

export default function PanConfirmationScreen({ onBack, onNavigate, route }: Props) {
  // Read params or use safe fallback
  const panData: PanVerificationResult = route?.params?.panData || {
    pan: 'ABCDE1234Z',
    fullName: 'JELIL AJAO',
    dob: '01/10/1990',
    isVerified: true,
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={3} totalSteps={6} onBack={onBack} title="Verify PAN" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Confirm Details</Text>
        <Text style={styles.subtitle}>
          Please confirm the details retrieved from Income Tax Department records.
        </Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>PAN RECORD</Text>
            <View style={styles.verifiedBadge}>
              <CheckCircle2 size={12} color={C.green} strokeWidth={2.5} />
              <Text style={styles.verifiedText}>OFFICIAL</Text>
            </View>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>PAN Number</Text>
            <Text style={styles.dataValue}>{panData.pan}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Full Name</Text>
            <Text style={styles.dataValue}>{panData.fullName}</Text>
          </View>
          {panData.dob && (
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Date of Birth</Text>
              <Text style={styles.dataValue}>{panData.dob}</Text>
            </View>
          )}
        </View>

        <View style={styles.secureCard}>
          <ShieldCheck size={20} color={C.goldDark} />
          <Text style={styles.secureText}>
            This information is used strictly for KYC compliance as per regulatory guidelines.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.goldBtn} 
          activeOpacity={0.85}
          onPress={() => onNavigate?.('PersonalDetails')}
        >
          <Text style={styles.goldBtnText}>Confirm &amp; Continue</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={onBack}>
          <Text style={styles.secondaryBtnText}>This is not me</Text>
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

  card: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: C.muted,
    letterSpacing: 1.2,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: C.greenLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '800',
    color: C.green,
    letterSpacing: 0.5,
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
    marginBottom: 16,
  },
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
  secondaryBtn: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.secondary,
  },
});
