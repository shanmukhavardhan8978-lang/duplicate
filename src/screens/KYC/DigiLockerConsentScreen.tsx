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
import { ShieldCheck, CheckCircle2, Lock } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';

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
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
}

export default function DigiLockerConsentScreen({ onBack, onNavigate }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={3} totalSteps={6} onBack={onBack} title="Verification" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.iconWrap}>
          <ShieldCheck size={48} color={C.goldDark} strokeWidth={1.5} />
        </View>

        <Text style={styles.title}>Connect DigiLocker</Text>
        <Text style={styles.subtitle}>
          Securely link your government-issued documents to instantly verify your identity.
        </Text>

        <View style={styles.consentCard}>
          <Text style={styles.cardHeader}>WILL BE FETCHED SECURELY</Text>
          
          <View style={styles.row}>
            <CheckCircle2 size={18} color="#10B981" />
            <Text style={styles.rowText}>Verified Identity (Aadhaar/PAN)</Text>
          </View>
          <View style={styles.row}>
            <CheckCircle2 size={18} color="#10B981" />
            <Text style={styles.rowText}>Full Legal Name</Text>
          </View>
          <View style={styles.row}>
            <CheckCircle2 size={18} color="#10B981" />
            <Text style={styles.rowText}>Date of Birth</Text>
          </View>
          <View style={styles.row}>
            <CheckCircle2 size={18} color="#10B981" />
            <Text style={styles.rowText}>Permanent Address</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.secureRow}>
            <Lock size={14} color={C.secondary} />
            <Text style={styles.secureText}>Official sources only. Data is never shared.</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.goldBtn} 
          activeOpacity={0.85}
          onPress={() => onNavigate?.('DigiLockerLoading')}
        >
          <Text style={styles.goldBtnText}>Continue to DigiLocker</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={() => onNavigate?.('MobileVerification')}>
          <Text style={styles.secondaryBtnText}>Use another method</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 24, paddingBottom: 40 },
  
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: C.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.5,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: C.secondary,
    lineHeight: 22,
    marginBottom: 32,
  },

  consentCard: {
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardHeader: {
    fontSize: 11,
    fontWeight: '700',
    color: C.muted,
    letterSpacing: 1.2,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  rowText: {
    fontSize: 15,
    color: C.primary,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 16,
  },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  secureText: {
    fontSize: 13,
    color: C.secondary,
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
