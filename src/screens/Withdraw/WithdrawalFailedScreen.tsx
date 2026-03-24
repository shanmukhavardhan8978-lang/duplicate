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
import { XCircle, X } from 'lucide-react-native';

const COLORS = {
  background: '#F9FAFB',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  red: '#EF4444',
  redLight: '#FEE2E2',
  border: '#E5E7EB',
};

interface Props {
  route: {
    params: {
      metalType: 'GOLD' | 'SILVER';
      reason: string;
      reference: string;
      amount: number;
    };
  };
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export default function WithdrawalFailedScreen({ route, onBack, onNavigate }: Props) {
  const { metalType, reason, reference, amount } = route.params || {};
  const isGold = metalType === 'GOLD';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')} style={styles.iconBtn}>
          <X size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}></Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* FAILED HERO */}
        <View style={styles.heroSection}>
          <View style={styles.iconRing}>
            <View style={styles.iconCircle}>
              <XCircle size={48} color={COLORS.red} strokeWidth={2} />
            </View>
          </View>
          <Text style={styles.failedTitle}>Withdrawal Failed</Text>
          <Text style={styles.failedSubtitle}>
            We couldn’t process your request.
          </Text>
        </View>

        {/* REASON CARD */}
        <View style={styles.reasonCard}>
          <View style={styles.reasonAccent} />
          <View style={styles.reasonContent}>
            <Text style={styles.reasonLabel}>REASON FOR FAILURE</Text>
            <Text style={styles.reasonText}>
              {reason === 'Insufficient balance.' 
                ? `Insufficient balance in your vault. Please ensure you have enough ${isGold ? 'gold' : 'silver'} before trying again.`
                : (reason || 'An unexpected error occurred while communicating with your bank. Please try again later.')}
            </Text>
          </View>
        </View>

        {/* DETAILS CARD */}
        <View style={styles.detailsCard}>
          <View style={styles.row}>
            <Text style={styles.label}>VAULT REFERENCE</Text>
            <Text style={styles.value}>{reference || '#SV-ERROR-00'}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>ATTEMPTED AMOUNT</Text>
            <Text style={styles.value}>₹{(amount || 0).toLocaleString()} ({isGold ? 'Gold' : 'Silver'})</Text>
          </View>
        </View>

      </ScrollView>

      {/* FOOTER ACTIONS */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.ctaBtn} 
          activeOpacity={0.8}
          onPress={onBack}
        >
          <Text style={styles.ctaBtnText}>Try Again</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryBtn} 
          activeOpacity={0.8}
          onPress={() => onNavigate('BankDetails')}
        >
          <Text style={styles.secondaryBtnText}>Change Bank Details</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.supportLink}>
          <Text style={styles.supportText}>Contact Support</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 16,
  },
  iconBtn: { padding: 8, marginLeft: -8 },
  headerTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 20, alignItems: 'center' },

  heroSection: { alignItems: 'center', marginTop: 16, marginBottom: 32 },
  iconRing: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.redLight, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  iconCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  failedTitle: { fontSize: 28, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 12, textAlign: 'center' },
  failedSubtitle: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22 },

  reasonCard: { width: '100%', flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 20, overflow: 'hidden', marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  reasonAccent: { width: 6, backgroundColor: COLORS.red },
  reasonContent: { flex: 1, padding: 20 },
  reasonLabel: { fontSize: 11, fontWeight: '800', color: COLORS.red, letterSpacing: 0.5, marginBottom: 8 },
  reasonText: { fontSize: 14, color: COLORS.textPrimary, lineHeight: 22, fontWeight: '500' },

  detailsCard: { width: '100%', backgroundColor: COLORS.white, borderRadius: 24, padding: 24, marginBottom: 32, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  label: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted, letterSpacing: 0.5 },
  value: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },

  footer: { paddingHorizontal: 20, paddingBottom: 34, backgroundColor: COLORS.background },
  ctaBtn: { width: '100%', backgroundColor: '#1F2937', paddingVertical: 18, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  ctaBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },

  secondaryBtn: { width: '100%', backgroundColor: COLORS.white, paddingVertical: 18, borderRadius: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border, marginBottom: 24 },
  secondaryBtnText: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '700' },

  supportLink: { alignItems: 'center', paddingVertical: 8 },
  supportText: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary },
});
