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
import { CheckCircle2, ShieldCheck, Zap, Database } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';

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
  onNavigate?: (screen: string) => void;
}

export default function DigiLockerSuccessScreen({ onNavigate }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      {/* On success, hide back button */}
      <KycHeader step={4} totalSteps={6} title="Success" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.iconWrap}>
          <CheckCircle2 size={48} color={C.green} strokeWidth={2} />
        </View>

        <Text style={styles.title}>Verification Successful</Text>
        <Text style={styles.subtitle}>
          Your documents have been securely retrieved from DigiLocker.
        </Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>IDENTITY DETAILS</Text>
            <View style={styles.verifiedBadge}>
              <CheckCircle2 size={12} color={C.green} strokeWidth={2.5} />
              <Text style={styles.verifiedText}>OFFICIAL</Text>
            </View>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Full Name</Text>
            <Text style={styles.dataValue}>JELIL AJAO</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Date of Birth</Text>
            <Text style={styles.dataValue}>01/10/1990</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Source</Text>
            <Text style={styles.dataValue}>DigiLocker Sync</Text>
          </View>
        </View>

        <View style={styles.trustBadges}>
          <View style={styles.trustRow}>
            <ShieldCheck size={18} color={C.goldDark} />
            <Text style={styles.trustText}>256-bit AES Encryption</Text>
          </View>
          <View style={styles.trustRow}>
            <Database size={18} color={C.goldDark} />
            <Text style={styles.trustText}>Govt. Backend Verified</Text>
          </View>
          <View style={styles.trustRow}>
            <Zap size={18} color={C.goldDark} />
            <Text style={styles.trustText}>Instant Auto-Sync</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.goldBtn} 
          activeOpacity={0.85}
          onPress={() => onNavigate?.('BankVerification')}
        >
          <Text style={styles.goldBtnText}>Continue to Bank Steps</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 24, paddingBottom: 60, alignItems: 'center' },
  
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: C.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.5,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: C.secondary,
    lineHeight: 22,
    marginBottom: 32,
    textAlign: 'center',
  },

  card: {
    width: '100%',
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 32,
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

  trustBadges: {
    width: '100%',
    gap: 12,
    paddingHorizontal: 10,
  },
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  trustText: {
    fontSize: 14,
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
  },
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
});
