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
} from 'react-native';
import { ArrowLeft, Info, ArrowDownUp, ShieldCheck } from 'lucide-react-native';
import { getLatestMetalPrices } from '../../services/pricingService';
import { amountToGrams, gramsToAmount } from '../../services/tradeCalculatorService';

const COLORS = {
  background: '#F9FAFB',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#FACC15',
  goldBg: '#FEF9C3',
  silverBtn: '#1F2937',
  silverBg: '#F3F4F6',
  green: '#10B981',
  border: '#E5E7EB',
};

const CHIPS = [500, 1000, 2000, 5000];

export default function BuyMetalScreen({ 
  mode: propMode, 
  onBack, 
  onNavigate,
  route 
}: { 
  mode?: 'GOLD' | 'SILVER', 
  onBack?: () => void, 
  onNavigate?: (screen: string, params?: any) => void,
  route?: { params?: { amount?: number } }
}) {
  const initialMode = propMode || 'SILVER';
  const [mode, setMode] = useState<'GOLD' | 'SILVER'>(initialMode);
  
  const [amountStr, setAmountStr] = useState(route?.params?.amount?.toString() || '1000');
  const [gramsStr, setGramsStr] = useState('');
  
  const prices = getLatestMetalPrices();
  const currentPrice = mode === 'GOLD' ? prices.gold.pricePerGram : prices.silver.pricePerGram;

  // Initialize grams on load
  useEffect(() => {
    if (amountStr) {
      const grams = amountToGrams(Number(amountStr), currentPrice);
      setGramsStr(grams.toFixed(2));
    }
  }, [mode]); // Recalculate on mode switch

  const handleAmountChange = (text: string) => {
    const val = text.replace(/[^0-9.]/g, '');
    setAmountStr(val);
    if (!val) {
      setGramsStr('');
      return;
    }
    const num = Number(val);
    setGramsStr(amountToGrams(num, currentPrice).toFixed(2));
  };

  const handleGramsChange = (text: string) => {
    const val = text.replace(/[^0-9.]/g, '');
    setGramsStr(val);
    if (!val) {
      setAmountStr('');
      return;
    }
    const num = Number(val);
    setAmountStr(gramsToAmount(num, currentPrice).toFixed(0));
  };

  const isGold = mode === 'GOLD';
  const themeAccent = isGold ? COLORS.gold : COLORS.silverBtn;
  const btnTextColor = isGold ? COLORS.textPrimary : COLORS.white;

  const handleBuyNow = () => {
    const numAmount = Number(amountStr) || 0;
    const numGrams = Number(gramsStr) || 0;
    if (numAmount <= 0 || numGrams <= 0) return;

    onNavigate?.('ReviewPurchase', {
      metalType: mode,
      amount: numAmount,
      ratePerGram: currentPrice,
      grams: numGrams,
      deliveryType: 'vault' // Default fallback, can be changed in review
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
        <Text style={styles.headerTitle}>Invest in {isGold ? 'Gold' : 'Silver'}</Text>
        <TouchableOpacity style={styles.headerIconBtn}>
          <Info size={20} color={COLORS.textMuted} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* TOGGLE */}
        <View style={styles.toggleContainer}>
          <View style={styles.togglePill}>
            <TouchableOpacity 
              style={[styles.toggleBtn, isGold && styles.toggleBtnActiveGold]}
              onPress={() => setMode('GOLD')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, isGold && styles.toggleTextActiveGold]}>Gold</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.toggleBtn, !isGold && styles.toggleBtnActiveSilver]}
              onPress={() => setMode('SILVER')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, !isGold && styles.toggleTextActiveSilver]}>Silver</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* LIVE RATE CARD */}
        <View style={styles.liveRateCard}>
          <View style={styles.liveRateHeader}>
            <View style={styles.liveDot} />
            <Text style={styles.liveLabel}>LIVE RATE</Text>
          </View>
          <View style={styles.rateValueRow}>
            <Text style={styles.rateAmount}>₹{currentPrice.toFixed(2)}</Text>
            <Text style={styles.rateUnit}>/gm</Text>
          </View>
          <Text style={styles.rateChange}>+0.42% (24h)</Text>
          
          <View style={styles.bankIconBg}>
            <View style={styles.pillar} />
            <View style={styles.pillar} />
            <View style={styles.pillar} />
            <View style={styles.roof} />
          </View>
        </View>

        {/* PURCHASE AMOUNT */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>PURCHASE AMOUNT</Text>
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
        </View>

        {/* SWAP ICON */}
        <View style={styles.swapContainer}>
          <View style={styles.swapBtn}>
            <ArrowDownUp size={14} color={COLORS.textSecondary} />
          </View>
        </View>

        {/* WEIGHT AMOUNT */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>{isGold ? 'GOLD' : 'SILVER'} WEIGHT</Text>
          <View style={styles.inputContainer}>
            <TextInput 
              style={[styles.textInput, { flex: 1, marginRight: 8 }]}
              value={gramsStr}
              onChangeText={handleGramsChange}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor={COLORS.textMuted}
            />
            <Text style={styles.inputSuffix}>gm</Text>
          </View>
        </View>

        {/* CHIPS */}
        <View style={styles.chipsRow}>
          {CHIPS.map(val => (
            <TouchableOpacity 
              key={val} 
              style={styles.chip}
              onPress={() => handleAmountChange(String(val))}
            >
              <Text style={styles.chipText}>₹{val}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* RESULT TEXT */}
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            You will get ≈ <Text style={styles.resultTextHighlight}>{gramsStr || '0'} gm {isGold ? 'Gold' : 'Silver'}</Text>
          </Text>
        </View>

        {/* CTA BUTTON */}
        <TouchableOpacity 
          style={[
            styles.ctaBtn, 
            { backgroundColor: themeAccent },
            (!Number(amountStr)) && { opacity: 0.5 }
          ]} 
          activeOpacity={0.8}
          onPress={handleBuyNow}
          disabled={!Number(amountStr)}
        >
          <Text style={[styles.ctaBtnText, { color: btnTextColor }]}>Buy Now →</Text>
        </TouchableOpacity>

        {/* SECURITY NOTE */}
        <View style={styles.securityNote}>
          <View style={styles.shieldIcon}>
            <ShieldCheck size={10} color={COLORS.white} />
          </View>
          <Text style={styles.securityText}>Stored securely in 100% insured vaults</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerIconBtn: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  
  // Toggle
  toggleContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  togglePill: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 30,
    padding: 4,
    width: 240,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 26,
  },
  toggleBtnActiveGold: {
    backgroundColor: COLORS.gold,
    shadowColor: COLORS.gold,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  toggleBtnActiveSilver: {
    backgroundColor: COLORS.silverBtn,
    shadowColor: COLORS.silverBtn,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  toggleTextActiveGold: {
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  toggleTextActiveSilver: {
    color: COLORS.white,
    fontWeight: '700',
  },
  
  // Live Rate Card
  liveRateCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  liveRateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.green,
    marginRight: 6,
  },
  liveLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
  rateValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  rateAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -1,
  },
  rateUnit: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: 2,
  },
  rateChange: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  bankIconBg: {
    position: 'absolute',
    right: 20,
    top: 20,
    width: 60,
    height: 60,
    opacity: 0.05,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  pillar: {
    width: 12,
    height: 30,
    backgroundColor: '#000',
  },
  roof: {
    position: 'absolute',
    top: 10,
    left: 0,
    width: '100%',
    height: 15,
    backgroundColor: '#000',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  
  // Inputs
  inputSection: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.silverBg,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  inputPrefix: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginRight: 8,
  },
  inputSuffix: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  textInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    padding: 0,
  },
  
  // Swap
  swapContainer: {
    alignItems: 'center',
    marginVertical: -8,
    zIndex: 10,
  },
  swapBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  
  // Chips
  chipsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 32,
    gap: 8,
  },
  chip: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  
  // Result
  resultContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  resultText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  resultTextHighlight: {
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  
  // CTA
  ctaBtn: {
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  ctaBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
  
  // Security Note
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  securityText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
});
