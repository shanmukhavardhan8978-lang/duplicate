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
import { ArrowLeft, ShieldCheck, Wallet } from 'lucide-react-native';
import { calculateDailyProjection, formatCurrency } from '../../services/planCalculatorService';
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
  goldLight: '#FEF9C3',
  silverBtn: '#1F2937',
  silverBg: '#F3F4F6',
  border: '#E5E7EB',
};

const CHIPS = [50, 100, 200, 500];

export default function DailySaveScreen({ onBack, onNavigate }: { onBack?: () => void, onNavigate?: (screen: string, params?: any) => void }) {
  const [mode, setMode] = useState<'GOLD' | 'SILVER'>('GOLD');
  const [selectedAmount, setSelectedAmount] = useState(100);

  const isGold = mode === 'GOLD';
  const themeAccent = isGold ? COLORS.gold : COLORS.silverBtn;
  const btnTextColor = isGold ? COLORS.textPrimary : COLORS.white;
  const iconBgColor = isGold ? COLORS.goldLight : '#E5E7EB';
  const iconColor = isGold ? COLORS.textPrimary : COLORS.textPrimary;

  const projectedMonthly = calculateDailyProjection(selectedAmount);
  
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
      planType: 'daily'
    });
  };

  const handlePlanSwitch = (plan: 'daily' | 'weekly' | 'monthly') => {
    if (plan === 'weekly') onNavigate?.('WeeklySave');
    if (plan === 'monthly') onNavigate?.('MonthlySave');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>DIGITAL VAULT</Text>
        <TouchableOpacity style={styles.profileBtn}>
          <View style={styles.profileImgPlaceholder} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* TITLE AREA */}
        <View style={styles.titleArea}>
          <Text style={styles.pageTitle}>Save Daily</Text>
          <Text style={styles.pageSubtitle}>Build your wealth one day at a time</Text>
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
          activePlan="daily"
          metalType={mode}
          onPlanChange={handlePlanSwitch}
        />

        {/* AMOUNT SECTION */}
        <View style={styles.amountSection}>
          <View style={styles.amountDisplayRow}>
            <Text style={[styles.currencySymbol, { color: isGold ? COLORS.goldDark : COLORS.textPrimary }]}>₹</Text>
            <Text style={styles.amountValue}>{selectedAmount}</Text>
          </View>
          <View style={[styles.amountUnderline, { backgroundColor: isGold ? COLORS.goldLight : COLORS.border }]} />
        </View>

        {/* QUICK CHIPS */}
        <View style={styles.chipsRow}>
          {CHIPS.map(val => {
            const isActive = selectedAmount === val;
            return (
              <TouchableOpacity 
                key={val} 
                style={[
                  styles.chip, 
                  isActive && isGold && styles.chipActiveGold,
                  isActive && !isGold && styles.chipActiveSilver
                ]}
                onPress={() => setSelectedAmount(val)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.chipText,
                  isActive && !isGold && { color: COLORS.white }
                ]}>₹{val}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* PROJECTED SAVINGS CARD */}
        <View style={styles.projectionCard}>
          <View style={[styles.projectionIconBox, { backgroundColor: iconBgColor }]}>
            <Wallet size={20} color={iconColor} />
          </View>
          <View style={styles.projectionTextContent}>
            <Text style={styles.projectionLabel}>PROJECTED SAVINGS</Text>
            <Text style={styles.projectionDesc}>
              You save <Text style={[styles.projectionHighlight, { color: isGold ? COLORS.goldDark : COLORS.textPrimary }]}>
                ₹{formatCurrency(projectedMonthly)}/month
              </Text> with this plan
            </Text>
          </View>
        </View>

        {/* CTA BUTTON */}
        <TouchableOpacity 
          style={[styles.ctaBtn, { backgroundColor: themeAccent }]} 
          activeOpacity={0.8}
          onPress={handleStartPlan}
        >
          <Text style={[styles.ctaBtnText, { color: btnTextColor }]}>Start Daily Save</Text>
        </TouchableOpacity>

        {/* FOOTER NOTE */}
        <View style={styles.footerNote}>
          <ShieldCheck size={14} color={COLORS.textSecondary} />
          <Text style={styles.footerText}>AUTO-DEBITED SECURELY. CANCEL ANYTIME.</Text>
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
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 1,
  },
  profileBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FDBA74',
    overflow: 'hidden',
  },
  profileImgPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FDBA74',
    opacity: 0.8,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  
  // Title
  titleArea: {
    marginTop: 16,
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
    marginBottom: 40,
  },
  togglePill: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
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
    fontSize: 15,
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
  
  // Amount Display
  amountSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  amountDisplayRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    fontSize: 28,
    fontWeight: '700',
    marginRight: 12,
    marginTop: 8,
  },
  amountValue: {
    fontSize: 72,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -2,
  },
  amountUnderline: {
    height: 2,
    width: 60,
    marginTop: 4,
    borderRadius: 1,
  },

  // Chips
  chipsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
    gap: 12,
  },
  chip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  chipActiveGold: {
    backgroundColor: COLORS.goldLight,
  },
  chipActiveSilver: {
    backgroundColor: COLORS.silverBtn,
  },
  chipText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  // Projection Card
  projectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  projectionIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  projectionTextContent: {
    flex: 1,
  },
  projectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginBottom: 4,
  },
  projectionDesc: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
    lineHeight: 22,
  },
  projectionHighlight: {
    fontWeight: '700',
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
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: 6,
    letterSpacing: 0.5,
  },
});
