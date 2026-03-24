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
import { X, CheckCircle, Download, ShieldCheck } from 'lucide-react-native';

const COLORS = {
  background: '#F9FAFB',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#FACC15',
  goldDark: '#CA8A04',
  green: '#10B981',
  border: '#E5E7EB',
};

interface Props {
  route: {
    params: {
      metalType: 'GOLD' | 'SILVER';
      amount: number;
      receivable: number;
      transactionId: string;
    };
  };
  onNavigate: (screen: string) => void;
}

export default function WithdrawalSuccessScreen({ route, onNavigate }: Props) {
  const { metalType, receivable, transactionId } = route.params || {};
  const isGold = metalType === 'GOLD';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')} style={styles.iconBtn}>
          <X size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Withdrawal</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* SUCCESS HERO */}
        <View style={styles.heroSection}>
          <View style={styles.iconRing}>
            <View style={styles.iconCircle}>
              <CheckCircle size={48} color={COLORS.green} strokeWidth={2} />
            </View>
          </View>
          <Text style={styles.successTitle}>Withdrawal Successful</Text>
          <Text style={styles.successSubtitle}>
            ₹{receivable?.toLocaleString()} from your {isGold ? 'Gold' : 'Silver'} sale has been sent to your bank account. It may take up to 24 hours to reflect.
          </Text>
        </View>

        {/* DETAILS CARD */}
        <View style={styles.detailsCard}>
          <View style={styles.row}>
            <Text style={styles.label}>AMOUNT</Text>
            <Text style={styles.valueLarge}>₹{receivable?.toLocaleString()}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>TO</Text>
            <Text style={styles.value}>HDFC Bank •••• 4821</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>TRANSACTION ID</Text>
            <Text style={styles.value}>{transactionId?.toUpperCase() || 'TX-883719'}</Text>
          </View>
        </View>

        {/* PRIMARY CTA */}
        <TouchableOpacity 
          style={[styles.ctaBtn, !isGold && { backgroundColor: '#1F2937' /* explicit silver tone if wanted, but navy fits both. Just ensuring dynamic logic is here */ }]} 
          activeOpacity={0.8}
          onPress={() => onNavigate('Home')}
        >
          <Text style={styles.ctaBtnText}>View Portfolio</Text>
        </TouchableOpacity>

        {/* SECONDARY CTA */}
        <TouchableOpacity 
          style={styles.secondaryBtn} 
          activeOpacity={0.8}
        >
          <Download size={18} color={COLORS.textPrimary} style={{ marginRight: 8 }} />
          <Text style={styles.secondaryBtnText}>Download Receipt</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* TRUST BADGE */}
      <View style={styles.footer}>
        <View style={styles.trustBadge}>
          <ShieldCheck size={16} color={COLORS.textSecondary} />
          <Text style={styles.trustText}>SILVARA SECURED</Text>
        </View>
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
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40, alignItems: 'center' },

  heroSection: { alignItems: 'center', marginTop: 32, marginBottom: 40 },
  iconRing: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  iconCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  successTitle: { fontSize: 28, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 12, textAlign: 'center' },
  successSubtitle: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22, maxWidth: '85%' },

  detailsCard: { width: '100%', backgroundColor: COLORS.white, borderRadius: 24, padding: 24, marginBottom: 32, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  label: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted, letterSpacing: 0.5 },
  valueLarge: { fontSize: 20, fontWeight: '800', color: COLORS.textPrimary },
  value: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },

  ctaBtn: { width: '100%', backgroundColor: '#1F2937', paddingVertical: 18, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  ctaBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },

  secondaryBtn: { width: '100%', flexDirection: 'row', backgroundColor: COLORS.white, paddingVertical: 18, borderRadius: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border },
  secondaryBtnText: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '700' },

  footer: { paddingBottom: 34, alignItems: 'center' },
  trustBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  trustText: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary, marginLeft: 6, letterSpacing: 1 },
});
