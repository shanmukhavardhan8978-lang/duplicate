import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { ArrowLeft, ShieldCheck, Landmark } from 'lucide-react-native';
import { getLatestMetalPrices } from '../../services/pricingService';
import {
  amountToGrams,
  calculateTax,
  calculateTotalPayable,
  formatCurrency,
} from '../../services/tradeCalculatorService';

const COLORS = {
  background: '#F9FAFB',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#FACC15',
  silverBtn: '#1F2937',
  silverBg: '#F3F4F6',
  green: '#10B981',
  border: '#E5E7EB',
};

interface ReviewPurchaseScreenProps {
  route?: {
    params?: {
      metalType?: 'GOLD' | 'SILVER';
      amount?: number;
      ratePerGram?: number;
      grams?: number;
      deliveryType?: 'vault' | 'delivery';
    }
  };
  onNavigate?: (screen: string, params?: any) => void;
  onBack?: () => void;
}

export default function ReviewPurchaseScreen({ route, onNavigate, onBack }: ReviewPurchaseScreenProps) {
  const initialParams = route?.params || {};
  
  const [metalType, setMetalType] = useState<'GOLD' | 'SILVER'>(initialParams.metalType || 'GOLD');
  const [amountStr, setAmountStr] = useState((initialParams.amount || 1000).toString());
  const [deliveryType, setDeliveryType] = useState<'vault' | 'delivery'>(initialParams.deliveryType || 'vault');
  
  const prices = getLatestMetalPrices();
  const currentPrice = metalType === 'GOLD' ? prices.gold.pricePerGram : prices.silver.pricePerGram;

  // Derived values
  const baseAmount = Number(amountStr) || 0;
  const grams = amountToGrams(baseAmount, currentPrice);
  const gst = calculateTax(baseAmount, 0.03); // 3% GST standard
  const totalPayable = calculateTotalPayable(baseAmount, gst, 0);

  const isGold = metalType === 'GOLD';
  const themeAccent = isGold ? COLORS.gold : COLORS.silverBtn;
  const btnTextColor = isGold ? COLORS.textPrimary : COLORS.white;

  const handleAmountChange = (text: string) => {
    const val = text.replace(/[^0-9.]/g, '');
    setAmountStr(val);
  };

  const handleProceedToPayment = () => {
    if (baseAmount <= 0) return;
    onNavigate?.('Payment', {
      metalType,
      amount: baseAmount,
      grams,
      ratePerGram: currentPrice,
      gst,
      totalPayable,
      deliveryType,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Purchase</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* METAL TOGGLE */}
        <View style={styles.toggleContainer}>
          <View style={styles.togglePill}>
            <TouchableOpacity 
              style={[styles.toggleBtn, isGold && styles.toggleBtnActiveGold]}
              onPress={() => setMetalType('GOLD')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, isGold && styles.toggleTextActiveGold]}>Gold</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.toggleBtn, !isGold && styles.toggleBtnActiveSilver]}
              onPress={() => setMetalType('SILVER')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, !isGold && styles.toggleTextActiveSilver]}>Silver</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SUMMARY CARD */}
        <View style={styles.card}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Buying {isGold ? '24K Gold' : 'Pure Silver'}</Text>
            <Text style={styles.summaryRate}>{formatCurrency(currentPrice)}/gm</Text>
          </View>
          
          <View style={styles.amountInputArea}>
            <Text style={styles.amountLabel}>ENTER AMOUNT</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputPrefix}>₹</Text>
              <TextInput 
                style={styles.textInput}
                value={amountStr}
                onChangeText={handleAmountChange}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
            <View style={styles.gramsResult}>
              <Text style={styles.gramsText}>You get ≈ <Text style={styles.gramsBold}>{grams.toFixed(4)} gm</Text></Text>
            </View>
          </View>
        </View>

        {/* DELIVERY / STORAGE */}
        <Text style={styles.sectionTitle}>STORAGE OPTION</Text>
        <View style={styles.card}>
          <TouchableOpacity 
            style={[styles.optionRow, deliveryType === 'vault' && styles.optionActive]}
            onPress={() => setDeliveryType('vault')}
            activeOpacity={0.7}
          >
            <View style={styles.optionIconBg}>
              <Landmark size={18} color={COLORS.textPrimary} />
            </View>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>Secure Vault</Text>
              <Text style={styles.optionDesc}>100% insured digital storage. Sell anytime.</Text>
            </View>
            <View style={[styles.radioOuter, deliveryType === 'vault' && { borderColor: themeAccent }]}>
              {deliveryType === 'vault' && <View style={[styles.radioInner, { backgroundColor: themeAccent }]} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* PRICE BREAKDOWN */}
        <Text style={styles.sectionTitle}>PRICE BREAKDOWN</Text>
        <View style={styles.card}>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Value of {isGold ? 'Gold' : 'Silver'}</Text>
            <Text style={styles.breakdownValue}>{formatCurrency(baseAmount)}</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>GST (3%)</Text>
            <Text style={styles.breakdownValue}>{formatCurrency(gst)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.breakdownRowTotal}>
            <Text style={styles.breakdownTotalLabel}>Total Payable</Text>
            <Text style={styles.breakdownTotalValue}>{formatCurrency(totalPayable)}</Text>
          </View>
        </View>

        <View style={{ height: 20 }} />

        {/* SECURITY NOTE */}
        <View style={styles.securityNote}>
          <View style={styles.shieldIcon}>
            <ShieldCheck size={10} color={COLORS.white} />
          </View>
          <Text style={styles.securityText}>100% Safe & Secure Payments</Text>
        </View>

      </ScrollView>

      {/* FIXED BOTTOM CTA */}
      <View style={styles.fixedBottom}>
        <TouchableOpacity 
          style={[styles.ctaBtn, { backgroundColor: themeAccent }, baseAmount <= 0 && { opacity: 0.5 }]} 
          activeOpacity={0.8}
          onPress={handleProceedToPayment}
          disabled={baseAmount <= 0}
        >
          <Text style={[styles.ctaBtnText, { color: btnTextColor }]}>Pay {formatCurrency(totalPayable)}</Text>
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
  headerIconBtn: { padding: 8, borderRadius: 20 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  
  // Toggle
  toggleContainer: { alignItems: 'center', marginBottom: 24, marginTop: 8 },
  togglePill: { flexDirection: 'row', backgroundColor: '#F3F4F6', borderRadius: 30, padding: 4, width: 240 },
  toggleBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 26 },
  toggleBtnActiveGold: {
    backgroundColor: COLORS.gold, shadowColor: COLORS.gold,
    shadowOpacity: 0.3, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  toggleBtnActiveSilver: {
    backgroundColor: COLORS.silverBtn, shadowColor: COLORS.silverBtn,
    shadowOpacity: 0.3, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  toggleText: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary },
  toggleTextActiveGold: { color: COLORS.textPrimary, fontWeight: '700' },
  toggleTextActiveSilver: { color: COLORS.white, fontWeight: '700' },

  sectionTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary, letterSpacing: 0.5, marginBottom: 10, marginLeft: 4, marginTop: 8 },
  
  card: {
    backgroundColor: COLORS.white, borderRadius: 20, padding: 20, marginBottom: 24,
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 1,
  },
  
  // Summary
  summaryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  summaryTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  summaryRate: { fontSize: 14, fontWeight: '600', color: COLORS.green },
  
  amountInputArea: { backgroundColor: COLORS.silverBg, borderRadius: 16, padding: 16 },
  amountLabel: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary, letterSpacing: 0.5, marginBottom: 8 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 12 },
  inputPrefix: { fontSize: 22, fontWeight: '600', color: COLORS.textPrimary, marginRight: 8 },
  textInput: { flex: 1, fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, padding: 0 },
  gramsResult: { alignItems: 'center' },
  gramsText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  gramsBold: { color: COLORS.textPrimary, fontWeight: '700' },

  // Options
  optionRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  optionActive: { opacity: 1 },
  optionIconBg: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.silverBg, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  optionTextContainer: { flex: 1 },
  optionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 2 },
  optionDesc: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 18 },
  radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: COLORS.border, justifyContent: 'center', alignItems: 'center' },
  radioInner: { width: 10, height: 10, borderRadius: 5 },

  // Breakdown
  breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  breakdownLabel: { fontSize: 14, color: COLORS.textSecondary, fontWeight: '500' },
  breakdownValue: { fontSize: 14, color: COLORS.textPrimary, fontWeight: '600' },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 12 },
  breakdownRowTotal: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  breakdownTotalLabel: { fontSize: 16, color: COLORS.textPrimary, fontWeight: '700' },
  breakdownTotalValue: { fontSize: 18, color: COLORS.textPrimary, fontWeight: '800' },

  // CTA
  fixedBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.white, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32, borderTopWidth: 1, borderTopColor: COLORS.border },
  ctaBtn: { paddingVertical: 18, borderRadius: 24, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  ctaBtnText: { fontSize: 16, fontWeight: '700' },

  // Security
  securityNote: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 40 },
  shieldIcon: { width: 16, height: 16, borderRadius: 8, backgroundColor: COLORS.textMuted, alignItems: 'center', justifyContent: 'center', marginRight: 6 },
  securityText: { fontSize: 12, color: COLORS.textMuted, fontWeight: '500' },
});
