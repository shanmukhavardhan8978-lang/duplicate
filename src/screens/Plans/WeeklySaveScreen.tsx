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
import { ArrowLeft, PiggyBank, ShieldCheck } from 'lucide-react-native';
import { calculateWeeklyProjection, formatCurrency } from '../../services/planCalculatorService';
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

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function WeeklySaveScreen({ onBack, onNavigate }: { onBack?: () => void, onNavigate?: (screen: string, params?: any) => void }) {
  const [mode, setMode] = useState<'GOLD' | 'SILVER'>('GOLD');
  const [selectedDay, setSelectedDay] = useState('TUE');
  
  // Weekly amount is fixed at 200 in the design
  const weeklyAmount = 200;

  const isGold = mode === 'GOLD';
  const themeAccent = isGold ? COLORS.gold : COLORS.silverBtn;
  const btnTextColor = isGold ? COLORS.textPrimary : COLORS.white;
  const iconBgColor = isGold ? COLORS.goldLight : '#E5E7EB';
  const iconColor = isGold ? COLORS.textPrimary : COLORS.textPrimary;

  const projectedYearly = calculateWeeklyProjection(weeklyAmount);

  const prices = getLatestMetalPrices();
  const currentPrice = isGold ? prices.gold.pricePerGram : prices.silver.pricePerGram;

  const handleStartPlan = () => {
    if (weeklyAmount <= 0) return;
    const grams = amountToGrams(weeklyAmount, currentPrice);
    
    onNavigate?.('ReviewPurchase', {
      metalType: mode,
      amount: weeklyAmount,
      ratePerGram: currentPrice,
      grams: grams,
      deliveryType: 'vault',
      planType: 'weekly'
    });
  };

  const handlePlanSwitch = (plan: 'daily' | 'weekly' | 'monthly') => {
    if (plan === 'daily') onNavigate?.('DailySave');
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
          <Text style={styles.pageTitle}>Save Weekly</Text>
          <Text style={styles.pageSubtitle}>Invest consistently every week</Text>
        </View>

        {/* TOGGLE */}
        <View style={styles.toggleContainer}>
          <View style={styles.togglePill}>
            <TouchableOpacity 
              style={[styles.toggleBtn, isGold && styles.toggleBtnActiveGold]}
              onPress={() => setMode('GOLD')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, isGold && styles.toggleTextActiveGold]}>GOLD</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.toggleBtn, !isGold && styles.toggleBtnActiveSilver]}
              onPress={() => setMode('SILVER')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, !isGold && styles.toggleTextActiveSilver]}>SILVER</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* PLAN SWITCHER */}
        <PlanSwitcher
          activePlan="weekly"
          metalType={mode}
          onPlanChange={handlePlanSwitch}
        />

        {/* AMOUNT SECTION */}
        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>WEEKLY INVESTMENT AMOUNT</Text>
          <View style={styles.amountDisplayRow}>
            <Text style={[styles.currencySymbol, { color: isGold ? COLORS.goldDark : COLORS.textPrimary }]}>₹</Text>
            <Text style={styles.amountValue}>{weeklyAmount}</Text>
          </View>
          <View style={[styles.amountUnderline, { backgroundColor: isGold ? '#F3E8C1' : COLORS.border }]} />
        </View>

        {/* DAY SELECTOR */}
        <View style={styles.daySection}>
          <Text style={styles.dayLabel}>PREFERRED DAY</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayScroll}>
            {DAYS.map(day => {
              const isActive = selectedDay === day;
              return (
                <TouchableOpacity 
                  key={day} 
                  style={[
                    styles.dayChip, 
                    isActive && isGold && styles.dayChipActiveGold,
                    isActive && !isGold && styles.dayChipActiveSilver
                  ]}
                  onPress={() => setSelectedDay(day)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.dayChipText,
                    isActive && !isGold && { color: COLORS.white },
                    isActive && isGold && { color: COLORS.textPrimary }
                  ]}>{day}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* PROJECTED SAVINGS CARD */}
        <View style={styles.projectionCard}>
          <View style={[styles.projectionIconBox, { backgroundColor: iconBgColor }]}>
            <PiggyBank size={24} color={iconColor} strokeWidth={1.5} />
          </View>
          <View style={styles.projectionTextContent}>
            <Text style={styles.projectionLabel}>PROJECTED SAVINGS</Text>
            <Text style={styles.projectionDesc}>
              You save{'\n'}<Text style={[styles.projectionHighlight, { color: isGold ? COLORS.goldDark : COLORS.textPrimary }]}>
                ₹{formatCurrency(projectedYearly)}
              </Text><Text style={styles.projectionSuffix}>/year</Text>
            </Text>
          </View>
          
          {/* Decorative arrow logic simplified */}
          <View style={styles.decorativeArrow}>
            <Text style={{ fontSize: 40, color: '#F3F4F6', fontWeight: '800' }}>↗</Text>
          </View>
        </View>

        {/* CTA BUTTON */}
        <TouchableOpacity 
          style={[styles.ctaBtn, { backgroundColor: themeAccent }]} 
          activeOpacity={0.8}
          onPress={handleStartPlan}
        >
          <Text style={[styles.ctaBtnText, { color: btnTextColor }]}>Start Weekly Save</Text>
        </TouchableOpacity>

        {/* FOOTER NOTE */}
        <View style={styles.footerNote}>
          <ShieldCheck size={14} color={COLORS.textSecondary} />
          <Text style={styles.footerText}>Flexible plan. Modify anytime.</Text>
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
    backgroundColor: '#F7CDB1',
    opacity: 0.9,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  
  // Title
  titleArea: {
    alignItems: 'center',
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
    backgroundColor: '#FDE047',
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
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
  toggleTextActiveGold: {
    color: COLORS.textPrimary,
  },
  toggleTextActiveSilver: {
    color: COLORS.white,
  },
  
  // Amount Display
  amountSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  amountLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginBottom: 16,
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
  },

  // Day Selector
  daySection: {
    marginBottom: 40,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginBottom: 16,
  },
  dayScroll: {
    paddingRight: 24,
    gap: 8,
  },
  dayChip: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayChipActiveGold: {
    backgroundColor: '#EAB308',
    borderColor: '#EAB308',
    shadowColor: '#EAB308',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  dayChipActiveSilver: {
    backgroundColor: COLORS.silverBtn,
    borderColor: COLORS.silverBtn,
    shadowColor: COLORS.silverBtn,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  dayChipText: {
    fontSize: 12,
    fontWeight: '700',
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
    borderWidth: 1,
    borderColor: COLORS.border,
    position: 'relative',
    overflow: 'hidden',
  },
  projectionIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    zIndex: 2,
  },
  projectionTextContent: {
    flex: 1,
    zIndex: 2,
  },
  projectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginBottom: 8,
  },
  projectionDesc: {
    fontSize: 20,
    color: COLORS.textPrimary,
    fontWeight: '600',
    lineHeight: 28,
  },
  projectionHighlight: {
    fontWeight: '800',
  },
  projectionSuffix: {
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  decorativeArrow: {
    position: 'absolute',
    right: 20,
    top: 20,
    zIndex: 1,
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
    color: COLORS.textSecondary,
    marginLeft: 6,
  },
});
