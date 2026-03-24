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
import { ArrowLeft, Landmark, ShieldAlert, Sparkles, Coins } from 'lucide-react-native';
import { withdrawService } from '../../services/withdrawService';

const COLORS = {
  background: '#F9FAFB',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#FACC15',
  goldDark: '#CA8A04',
  silverBtn: '#1F2937',
  red: '#EF4444',
  redBg: '#FEF2F2',
  redBorder: '#FCA5A5',
  border: '#E5E7EB',
};

interface Props {
  route: {
    params: {
      metalType: 'GOLD' | 'SILVER';
      amount: number;
      availableGrams: string | number;
      charges: number;
      receivable: number;
      bankId: string;
    };
  };
  onBack: () => void;
  onNavigate: (screen: string, params?: any) => void;
}

export default function ConfirmWithdrawalScreen({ route, onBack, onNavigate }: Props) {
  const { metalType, amount, availableGrams, charges, receivable, bankId } = route.params || {};
  const [isProcessing, setIsProcessing] = useState(false);

  const isGold = metalType === 'GOLD';
  const themeAccent = isGold ? COLORS.goldDark : COLORS.silverBtn;
  const btnTextColor = COLORS.white;

  const handleConfirm = async () => {
    try {
      setIsProcessing(true);
      const res = await withdrawService.processWithdrawal({
        metalType,
        requestedAmount: amount,
        charges,
        receivableAmount: receivable,
        bankAccountId: bankId,
      });
      // Success
      onNavigate('WithdrawalSuccess', {
        metalType,
        amount,
        receivable,
        transactionId: res.transaction.id,
      });
    } catch (e: any) {
      // Failure
      onNavigate('WithdrawalFailed', {
        metalType,
        amount,
        reason: e.message || 'We couldn’t process your request.',
        reference: `REJ-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.iconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirmation</Text>
        <Text style={styles.brandText}>DIGITAL VAULT</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* TOP ASSET CARD */}
        <View style={styles.assetCard}>
          <View style={styles.assetHeaderRow}>
            <View style={styles.assetIconBox}>
              {isGold ? <Sparkles size={20} color={COLORS.goldDark} /> : <Coins size={20} color={COLORS.textPrimary} />}
            </View>
            <View style={styles.assetTypeCol}>
              <Text style={styles.cardLabel}>ASSET CLASS</Text>
              <Text style={styles.assetValue}>{isGold ? '24K Gold' : '99.9% Silver'}</Text>
            </View>
            <View style={styles.assetQtyCol}>
              <Text style={styles.cardLabelRight}>QUANTITY</Text>
              <Text style={styles.assetValueRight}>{availableGrams} gm</Text>
            </View>
          </View>
        </View>

        {/* MAIN AMOUNT AREA */}
        <View style={styles.centerAmountArea}>
          <Text style={styles.amountLabel}>AMOUNT TO BE CREDITED</Text>
          <Text style={styles.hugeAmount}>₹{receivable?.toLocaleString()}</Text>
          <View style={styles.guaranteePill}>
            <Text style={styles.guaranteeText}>Guaranteed Exchange Rate</Text>
          </View>
        </View>

        {/* SUMMARY CARD */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Selling Price</Text>
            <Text style={styles.summaryValue}>₹{amount?.toLocaleString()}</Text>
          </View>
          <View style={[styles.summaryRow, { marginBottom: 16 }]}>
            <Text style={styles.summaryLabel}>Transaction Fee</Text>
            <Text style={[styles.summaryCharge, charges === 0 && { color: '#10B981' }]}>
              {charges === 0 ? 'FREE' : `-₹${charges}`}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={[styles.summaryRow, { marginTop: 16 }]}>
            <Text style={styles.netAmountLabel}>Net Amount</Text>
            <Text style={styles.netAmountValue}>₹{receivable?.toLocaleString()}</Text>
          </View>
        </View>

        {/* BANK DESTINATION CARD */}
        <View style={styles.bankCard}>
          <View style={styles.bankLeft}>
            <View style={styles.bankIconWrap}>
              <Landmark size={20} color={COLORS.textPrimary} />
            </View>
            <View>
              <Text style={styles.bankTitle}>Transfer To</Text>
              <Text style={styles.bankAccount}>HDFC Bank •••• 4821</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Text style={[styles.changeBankText, { color: themeAccent }]}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* WARNING CARD */}
        <View style={styles.warningCard}>
          <ShieldAlert size={20} color={COLORS.red} style={{ marginTop: 2 }} />
          <Text style={styles.warningText}>
            This action cannot be reversed once confirmed. Funds will be credited to your bank account within 24 hours.
          </Text>
        </View>

      </ScrollView>

      {/* FOOTER CTA */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.ctaBtn, { backgroundColor: isProcessing ? COLORS.textMuted : themeAccent }]} 
          activeOpacity={0.8}
          disabled={isProcessing}
          onPress={handleConfirm}
        >
          {isProcessing ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={[styles.ctaBtnText, { color: btnTextColor }]}>Confirm & Withdraw ₹{receivable?.toLocaleString()}</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  iconBtn: { padding: 8, marginLeft: -8 },
  headerTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  brandText: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },

  cardLabel: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary, letterSpacing: 0.5, marginBottom: 4 },
  cardLabelRight: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary, letterSpacing: 0.5, marginBottom: 4, textAlign: 'right' },
  
  assetCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
    marginTop: 10,
  },
  assetHeaderRow: { flexDirection: 'row', alignItems: 'center' },
  assetIconBox: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 16
  },
  assetTypeCol: { flex: 1 },
  assetValue: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  assetQtyCol: { alignItems: 'flex-end' },
  assetValueRight: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'right' },

  centerAmountArea: { alignItems: 'center', marginBottom: 32 },
  amountLabel: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary, letterSpacing: 1, marginBottom: 12 },
  hugeAmount: { fontSize: 44, fontWeight: '800', color: COLORS.textPrimary, letterSpacing: -1, marginBottom: 16 },
  guaranteePill: { backgroundColor: '#ECFDF5', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: '#A7F3D0' },
  guaranteeText: { fontSize: 12, fontWeight: '600', color: '#059669' },

  summaryCard: { backgroundColor: '#F3F4F6', borderRadius: 20, padding: 20, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  summaryLabel: { fontSize: 14, color: COLORS.textSecondary, fontWeight: '500' },
  summaryValue: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  summaryCharge: { fontSize: 14, fontWeight: '700', color: COLORS.red },
  divider: { height: 1, backgroundColor: '#E5E7EB' },
  netAmountLabel: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  netAmountValue: { fontSize: 18, fontWeight: '800', color: COLORS.textPrimary },

  bankCard: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.white, borderRadius: 20, padding: 16, marginBottom: 16,
    shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 1,
  },
  bankLeft: { flexDirection: 'row', alignItems: 'center' },
  bankIconWrap: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  bankTitle: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, marginBottom: 2 },
  bankAccount: { fontSize: 14, color: COLORS.textPrimary, fontWeight: '700' },
  changeBankText: { fontSize: 13, fontWeight: '700' },

  warningCard: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: COLORS.redBg, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.redBorder,
    marginBottom: 20,
  },
  warningText: { flex: 1, fontSize: 13, fontWeight: '500', color: '#991B1B', lineHeight: 18, marginLeft: 12 },

  footer: { paddingHorizontal: 20, paddingBottom: 34, paddingTop: 16, backgroundColor: COLORS.background },
  ctaBtn: { paddingVertical: 18, borderRadius: 28, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  ctaBtnText: { fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
});
