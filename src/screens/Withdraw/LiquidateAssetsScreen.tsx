import React, { useState } from 'react';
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
import { ArrowLeft, Wallet, ShieldCheck, Landmark } from 'lucide-react-native';
import { getLatestMetalPrices } from '../../services/pricingService';
import { calculateCharges, calculateReceivable } from '../../services/tradeCalculatorService';
import { walletService } from '../../services/walletService';
import { bankService } from '../../services/bankService';

const COLORS = {
  background: '#F9FAFB',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#FACC15',
  goldDark: '#CA8A04',
  silverBtn: '#1F2937',
  silverBg: '#F3F4F6',
  red: '#EF4444',
  border: '#E5E7EB',
};

export default function LiquidateAssetsScreen({ mode: propMode, onBack, onNavigate }: { mode?: 'GOLD' | 'SILVER', onBack?: () => void, onNavigate?: (screen: string, params?: any) => void }) {
  const initialMode = propMode || 'GOLD';
  const [mode, setMode] = useState<'GOLD' | 'SILVER'>(initialMode);
  const [amountStr, setAmountStr] = useState('0');
  const [isProcessing, setIsProcessing] = useState(false);
  const [balances, setBalances] = React.useState({ gold: 0, silver: 0 });
  const [prices, setPrices] = React.useState<any>(null);
  const [bankId, setBankId] = React.useState<string | null>(null);

  React.useEffect(() => {
    // Listen to real-time wallet service changes
    const unsubscribe = walletService.subscribe(setBalances);
    
    // Get live prices to calculate grams
    const p = getLatestMetalPrices();
    setPrices(p);

    // Get linked bank silently (for mock purposes)
    bankService.getLinkedAccount().then(acc => setBankId(acc.id));

    return unsubscribe;
  }, []);

  const isGold = mode === 'GOLD';
  
  const availableBalance = isGold ? balances.gold : balances.silver;
  const pricePerGram = isGold ? prices?.gold?.pricePerGram || 1 : prices?.silver?.pricePerGram || 1;
  const availableGrams = (availableBalance / pricePerGram).toFixed(4);

  const handleSetMax = () => {
    setAmountStr(availableBalance.toString());
  };

  const amount = Number(amountStr) || 0;
  const charges = calculateCharges(amount, mode);
  const receivable = calculateReceivable(amount, charges);

  const themeAccent = isGold ? COLORS.goldDark : COLORS.silverBtn;
  const btnTextColor = isGold ? COLORS.white : COLORS.white;

  const handleWithdraw = () => {
    if (amount <= 0) return alert('Enter a valid amount');
    if (amount > availableBalance) return alert('Insufficient balance');
    if (!bankId) return alert('No bank account linked');

    // Route to confirmation screen with payload
    if (onNavigate) {
      onNavigate('ConfirmWithdrawal', {
        metalType: mode,
        amount,
        availableGrams,
        charges,
        receivable,
        bankId
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Liquidate Assets</Text>
        <TouchableOpacity style={styles.headerIconBtn}>
          {!isGold && <Wallet size={20} color={COLORS.textPrimary} />}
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

        {/* AVAILABLE BALANCE */}
        <View style={styles.balanceCard}>
          <View>
            <Text style={styles.cardLabel}>AVAILABLE BALANCE</Text>
            <View style={styles.balanceRow}>
              <Text style={styles.balanceAmount}>₹{availableBalance.toLocaleString()}</Text>
              {!isGold && (
                <View style={styles.iconBox}>
                  <View style={styles.coinStack}>
                    <View style={styles.coin} />
                    <View style={[styles.coin, { top: -4 }]} />
                    <View style={[styles.coin, { top: -8 }]} />
                  </View>
                </View>
              )}
            </View>
            {isGold ? (
              <Text style={styles.holdingsText}>{availableGrams} gm</Text>
            ) : (
              <Text style={styles.holdingsText}>Holdings: <Text style={styles.holdingsHighlight}>{availableGrams} gm of Silver</Text></Text>
            )}
          </View>
          {isGold && <Text style={styles.balanceGramsRight}>{availableGrams} gm</Text>}
        </View>

        {/* AMOUNT TO SELL */}
        <View style={styles.sellCard}>
          <Text style={styles.cardLabel}>AMOUNT TO SELL</Text>
          <View style={styles.inputRow}>
            <View style={styles.inputPrefixWrap}>
              <Text style={styles.inputPrefix}>₹</Text>
            </View>
            <TextInput 
              style={styles.textInput}
              value={amountStr}
              onChangeText={(val) => setAmountStr(val.replace(/[^0-9]/g, ''))}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#D1D5DB"
            />
            <TouchableOpacity style={styles.maxBtn} onPress={handleSetMax}>
              <Text style={[styles.maxBtnText, isGold && { color: COLORS.goldDark }]}>MAX</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SUMMARY CARD */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Current Value</Text>
            <Text style={styles.summaryValue}>₹{amount.toLocaleString()}</Text>
          </View>
          <View style={[styles.summaryRow, { marginBottom: 16 }]}>
            <Text style={styles.summaryLabel}>Charges (Tax & Handling)</Text>
            <Text style={styles.summaryCharge}>-₹{charges}</Text>
          </View>
          <View style={styles.divider} />
          <View style={[styles.summaryRow, { marginTop: 16 }]}>
            <Text style={styles.receivableLabel}>Receivable Amount</Text>
            <Text style={styles.receivableValue}>₹{receivable.toLocaleString()}</Text>
          </View>
        </View>

        {/* BANK CARD */}
        <View style={styles.bankCard}>
          <View style={styles.bankLeft}>
            <View style={styles.bankIconWrap}>
              <Landmark size={20} color={COLORS.textPrimary} />
            </View>
            <View>
              <Text style={styles.bankName}>HDFC Bank</Text>
              <Text style={styles.bankAccount}>•••• 4821</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Text style={[styles.changeBankText, isGold && { color: COLORS.goldDark }]}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* CTA BUTTON */}
        <TouchableOpacity 
          style={[styles.ctaBtn, { backgroundColor: themeAccent }]} 
          activeOpacity={0.8}
          onPress={handleWithdraw}
        >
          <Text style={[styles.ctaBtnText, { color: btnTextColor }]}>
            WITHDRAW NOW
          </Text>
        </TouchableOpacity>

        {/* TRANSFER NOTE */}
        <View style={styles.transferNote}>
          <View style={styles.secureRow}>
            <ShieldCheck size={14} color={COLORS.textSecondary} />
            <Text style={styles.secureText}>SECURE & INSTANT TRANSFER</Text>
          </View>
          {!isGold && (
            <Text style={styles.transferSubText}>Funds will be credited to your linked bank account within 30 minutes.</Text>
          )}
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
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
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
    marginBottom: 24,
  },
  togglePill: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 30,
    padding: 4,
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
    shadowOpacity: 0.2,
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

  // Shared Cards
  cardLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
    marginBottom: 8,
  },

  // Available Balance
  balanceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -1,
    marginBottom: 8,
  },
  holdingsText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  holdingsHighlight: {
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  balanceGramsRight: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
    alignSelf: 'center',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#E0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: 0,
    top: -20,
  },
  coinStack: {
    position: 'relative',
    height: 20,
    width: 20,
  },
  coin: {
    width: 20,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#818CF8',
    borderWidth: 1,
    borderColor: '#4F46E5',
    position: 'absolute',
  },

  // Sell Card
  sellCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputPrefixWrap: {
    marginRight: 8,
  },
  inputPrefix: {
    fontSize: 32,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  textInput: {
    flex: 1,
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.textPrimary,
    padding: 0,
  },
  maxBtn: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  maxBtnText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: COLORS.textSecondary,
  },

  // Summary Card
  summaryCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  summaryCharge: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.red,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  receivableLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  receivableValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  // Bank Card
  bankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  bankLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  bankName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  bankAccount: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  changeBankText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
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
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // Note
  transferNote: {
    alignItems: 'center',
  },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  secureText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: 6,
    letterSpacing: 0.5,
  },
  transferSubText: {
    fontSize: 11,
    color: COLORS.textMuted,
    textAlign: 'center',
    maxWidth: '80%',
  },
});
