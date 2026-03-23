import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { ArrowLeft, ShieldCheck, TrendingUp } from 'lucide-react-native';
import { calculateMonthlyProjection, calculatePlanGrowth, formatCurrency } from '../../services/planCalculatorService';
import { getLatestMetalPrices } from '../../services/pricingService';
import { amountToGrams } from '../../services/tradeCalculatorService';
import PlanSwitcher from '../../components/plans/PlanSwitcher';

const COLORS = {
  background: '#F9FAFB',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#FACC15',
  goldDark: '#CA8A04',
  goldLight: '#FDE047',
  silverBtn: '#1F2937',
  silverBg: '#F3F4F6',
  greenBg: '#ECFDF5',
  greenText: '#10B981',
  border: '#E5E7EB',
};

const CHIPS = [500, 1000, 2000, 5000];
const DATES = [1, 2, 3, 4, 5, 6, 7];

export default function MonthlySaveScreen({ onBack, onNavigate }: { onBack?: () => void, onNavigate?: (screen: string, params?: any) => void }) {
  const [mode, setMode] = useState<'GOLD' | 'SILVER'>('GOLD');
  const [selectedAmount, setSelectedAmount] = useState(2000);
  const [selectedDate, setSelectedDate] = useState(5);

  const isGold = mode === 'GOLD';
  const themeAccent = isGold ? '#EAB308' : COLORS.silverBtn;
  const btnTextColor = isGold ? COLORS.textPrimary : COLORS.white;

  const yearlyBase = calculateMonthlyProjection(selectedAmount);
  const estimatedGrowth = calculatePlanGrowth(yearlyBase);
  const estimatedTotal = yearlyBase + estimatedGrowth;

  const prices = getLatestMetalPrices();
  const currentPrice = isGold ? prices.gold.pricePerGram : prices.silver.pricePerGram;

  const handleStartPlan = () => {
    if (selectedAmount <= 0) return;
    const grams = amountToGrams(selectedAmount, currentPrice);
    
    onNavigate?.('ReviewPurchase', {
      metalType: mode,
      amount: selectedAmount,
      ratePerGram: currentPrice,
      grams: grams,
      deliveryType: 'vault',
      planType: 'monthly'
    });
  };

  const handlePlanSwitch = (plan: 'daily' | 'weekly' | 'monthly') => {
    if (plan === 'daily') onNavigate?.('DailySave');
    if (plan === 'weekly') onNavigate?.('WeeklySave');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Save Monthly</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* TITLE AREA */}
        <View style={styles.titleArea}>
          <Text style={styles.pageTitle}>Save Monthly</Text>
          <Text style={styles.pageSubtitle}>Grow your savings every month</Text>
        </View>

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

        {/* PLAN SWITCHER */}
        <PlanSwitcher
          activePlan="monthly"
          metalType={mode}
          onPlanChange={handlePlanSwitch}
        />

        {/* AMOUNT CARD */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>MONTHLY INVESTMENT</Text>
          <View style={styles.amountDisplayRow}>
            <Text style={[styles.currencySymbol, { color: isGold ? COLORS.textPrimary : COLORS.textPrimary }]}>₹</Text>
            <Text style={styles.amountValue}>{selectedAmount}</Text>
          </View>

          {/* QUICK CHIPS */}
          <View style={styles.chipsRow}>
            {CHIPS.map(val => {
              const isActive = selectedAmount === val;
              return (
                <TouchableOpacity 
                  key={val} 
                  style={[
                    styles.amountChip, 
                    isActive && isGold && styles.amountChipActiveGold,
                    isActive && !isGold && styles.amountChipActiveSilver
                  ]}
                  onPress={() => setSelectedAmount(val)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.amountChipText,
                    isActive && !isGold && { color: COLORS.white }
                  ]}>₹{val}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* DATE SELECTOR */}
        <View style={styles.dateSection}>
          <View style={styles.dateHeaderRow}>
            <Text style={styles.dateLabel}>SELECT INVESTMENT DATE</Text>
            <Text style={[styles.dateHighlight, { color: isGold ? COLORS.goldDark : COLORS.textPrimary }]}>
              {selectedDate}{selectedDate === 1 ? 'st' : selectedDate === 2 ? 'nd' : selectedDate === 3 ? 'rd' : 'th'} of every month
            </Text>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateScroll}>
            {DATES.map(date => {
              const isActive = selectedDate === date;
              return (
                <TouchableOpacity 
                  key={date} 
                  style={[
                    styles.dateChip, 
                    isActive && isGold && styles.dateChipActiveGold,
                    isActive && !isGold && styles.dateChipActiveSilver
                  ]}
                  onPress={() => setSelectedDate(date)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.dateChipText,
                    isActive && !isGold && { color: COLORS.white }
                  ]}>{date}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* ESTIMATED VALUE CARD */}
        <View style={styles.projectionCard}>
          <View style={styles.projectionHeader}>
            <Text style={styles.projectionCardLabel}>Estimated value in 1 year</Text>
            <TrendingUp size={24} color="#E5E7EB" strokeWidth={3} />
          </View>
          
          <View style={styles.projectionValuesRow}>
            <Text style={styles.projectionValue}>₹{formatCurrency(estimatedTotal)}</Text>
            <View style={styles.growthBadge}>
              <Text style={styles.growthText}>+ ₹{formatCurrency(estimatedGrowth)} growth</Text>
            </View>
          </View>
          
          {/* Progress bar mock */}
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { backgroundColor: themeAccent }]} />
          </View>
        </View>

        {/* CTA BUTTON */}
        <TouchableOpacity 
          style={[styles.ctaBtn, { backgroundColor: themeAccent }]} 
          activeOpacity={0.8}
          onPress={handleStartPlan}
        >
          <Text style={[styles.ctaBtnText, { color: btnTextColor }]}>Start Monthly Plan</Text>
        </TouchableOpacity>

        {/* FOOTER NOTE */}
        <View style={styles.footerNote}>
          <ShieldCheck size={14} color="#9CA3AF" />
          <Text style={styles.footerText}>Safe, automatic, and secure investments.</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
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
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  
  // Title
  titleArea: {
    marginTop: 8,
    marginBottom: 32,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  
  // Toggle
  toggleContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  togglePill: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderRadius: 30,
    padding: 4,
    width: '100%',
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 26,
  },
  toggleBtnActiveGold: {
    backgroundColor: COLORS.goldLight,
    shadowColor: COLORS.gold,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 1,
    borderColor: '#FDE047',
    elevation: 1,
  },
  toggleBtnActiveSilver: {
    backgroundColor: COLORS.silverBg,
    shadowColor: COLORS.silverBtn,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 1,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
  },
  toggleTextActiveGold: {
    color: COLORS.textPrimary,
  },
  toggleTextActiveSilver: {
    color: COLORS.textPrimary,
  },
  
  // Amount Card
  amountCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  amountLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginBottom: 16,
  },
  amountDisplayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: '700',
    marginRight: 12,
  },
  amountValue: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -1,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  amountChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  amountChipActiveGold: {
    backgroundColor: '#FDE047',
  },
  amountChipActiveSilver: {
    backgroundColor: COLORS.silverBtn,
  },
  amountChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  // Date Selector
  dateSection: {
    marginBottom: 32,
  },
  dateHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
  dateHighlight: {
    fontSize: 13,
    fontWeight: '700',
  },
  dateScroll: {
    paddingRight: 24,
    gap: 12,
  },
  dateChip: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateChipActiveGold: {
    backgroundColor: '#EAB308',
    shadowColor: '#EAB308',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  dateChipActiveSilver: {
    backgroundColor: COLORS.silverBtn,
    shadowColor: COLORS.silverBtn,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  dateChipText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },

  // Projection Card
  projectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  projectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  projectionCardLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  projectionValuesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  projectionValue: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginRight: 12,
  },
  growthBadge: {
    backgroundColor: COLORS.greenBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  growthText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.greenText,
  },
  progressBarBg: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F3F4F6',
    width: '100%',
  },
  progressBarFill: {
    height: 6,
    borderRadius: 3,
    width: '65%',
  },

  // CTA
  ctaBtn: {
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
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

  // Footer
  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#9CA3AF',
    marginLeft: 6,
  },
});
