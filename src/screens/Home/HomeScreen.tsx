import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  SafeAreaView,
  ImageBackground,
  PanResponder,
  Animated,
  Image,
  Easing,
} from 'react-native';
import {
  Menu,
  User,
  Wallet,
  Bell,
  Sparkles,
  CircleMinus,
  CirclePlus,
  ShoppingCart,
  Calculator,
  Truck,
  ChevronRight,
  Home,
  TrendingUp,
  Star,
  Clock,
  Shield,
  Lock,
  ArrowRight,
  Phone,
  Coins,
} from 'lucide-react-native';
import QuickActions from '../../components/common/QuickActions';
import SupportSection from '../../components/common/SupportSection';
import { walletService } from '../../services/walletService';
import { getLatestMetalPrices } from '../../services/pricingService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ─── Colors ───────────────────────────────────────────────────────────────────
const COLORS = {
  gold: '#C9A84C',
  goldLight: '#E8C96A',
  goldDark: '#A8832A',
  goldBg: '#FDF6E3',
  goldBgCard: '#FBF0CE',
  white: '#FFFFFF',
  black: '#111111',
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textMuted: '#999999',
  green: '#2E7D4F',
  greenBg: '#E8F5EE',
  border: '#EEEEEE',
  bgLight: '#F8F8F8',
  sliderTrack: '#E8E0CC',
  orange: '#E5940A',
  purple: '#9B6DD6',
  purpleBg: '#F0EBF9',
  teal: '#2BA891',
  tealBg: '#E6F4F2',
  silverTab: '#888888',
  badgeGreen: '#2E7D4F',
  shadow: 'rgba(0,0,0,0.08)',
};

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const AMOUNT_CHIPS = ['₹1,000', '₹2,000', '₹3,000', '₹5,000'];
const SELECTED_CHIP = 1; // ₹2,000


const SAVING_PLANS = [
  {
    id: 1,
    title: 'Save Daily',
    subtitle: 'Starts from just ₹10/day',
    iconBg: COLORS.purpleBg,
    iconColor: COLORS.purple,
  },
  {
    id: 2,
    title: 'Save Weekly',
    subtitle: 'Starts from just ₹50/week',
    iconBg: COLORS.tealBg,
    iconColor: COLORS.teal,
  },
  {
    id: 3,
    title: 'Save Monthly',
    subtitle: 'Starts from just ₹100/month',
    iconBg: '#FFF3E0',
    iconColor: '#E5940A',
  },
];

const ARTICLES = [
  {
    id: 1,
    tag: 'ARTICLE',
    tagColor: COLORS.gold,
    title: 'Top 5 Tech Stocks to Watch in Q3 2024',
    desc: 'Understand how the latest AI developments are shaping the market...',
    bg: '#F0EDE4',
    label: 'INSIGHT',
  },
  {
    id: 2,
    tag: 'INVEST',
    tagColor: '#2E7D4F',
    title: 'New Su...',
    desc: 'Invest in energy n...',
    bg: '#D4E8D0',
    label: '',
  },
];


// ─── Header & Ticker ──────────────────────────────────────────────────────────
const LiveRateTicker = ({ initialMetal = 'gold' }: { initialMetal?: 'gold' | 'silver' }) => {
  const [activeMetal, setActiveMetal] = useState<'gold' | 'silver'>(initialMetal);
  const [prices, setPrices] = useState<any>(null);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0.4)).current;
  const lastManualUpdate = useRef(Date.now());

  // Pulse animation for live indicator
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
        Animated.timing(pulseAnim, { toValue: 0.4, duration: 1200, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
      ])
    ).start();
  }, []);

  // Full Bidirectional Swipe Detection (Completely Independent)
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dx) > 5,
      onPanResponderMove: (_, gestureState) => {
        // Direct tracking
        slideAnim.setValue(gestureState.dx * 0.4);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (Math.abs(gestureState.dx) > 20) {
          const nextMetal = activeMetal === 'gold' ? 'silver' : 'gold';
          const direction = gestureState.dx > 0 ? 1 : -1;
          handleManualChangeWithDirection(nextMetal, direction);
        } else {
          Animated.spring(slideAnim, {
            toValue: 0,
            useNativeDriver: true,
            bounciness: 0,
          }).start();
        }
      },
    })
  ).current;

  useEffect(() => {
    setPrices(getLatestMetalPrices());
    
    const priceInterval = setInterval(() => {
      setPrices(getLatestMetalPrices());
    }, 10000);

    const autoRotateInterval = setInterval(() => {
      // Independent rotation
      if (Date.now() - lastManualUpdate.current < 12000) return;
      const next = activeMetal === 'gold' ? 'silver' : 'gold';
      handleManualChangeWithDirection(next, -1, true);
    }, 10000);

    return () => {
      clearInterval(priceInterval);
      clearInterval(autoRotateInterval);
    };
  }, [activeMetal]);

  const handleManualChangeWithDirection = (targetMetal: 'gold' | 'silver', direction: number, isAuto = false) => {
    if (targetMetal === activeMetal && !isAuto) return;
    lastManualUpdate.current = Date.now();
    
    // Smooth, no-bounce, direction-aware animation (350ms)
    const outTarget = direction * 60; 
    
    Animated.parallel([
      Animated.timing(slideAnim, { 
        toValue: outTarget, 
        duration: 350, 
        useNativeDriver: true, 
        easing: Easing.inOut(Easing.ease) 
      }),
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => {
      setActiveMetal(targetMetal);
      slideAnim.setValue(-outTarget); 
      Animated.parallel([
        Animated.timing(slideAnim, { 
          toValue: 0, 
          duration: 350, 
          useNativeDriver: true, 
          easing: Easing.inOut(Easing.ease) 
        }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    });
  };

  const isGold = activeMetal === 'gold';
  const currentPrice = isGold ? prices?.gold?.pricePerGram : prices?.silver?.pricePerGram;
  const pillBg = isGold ? '#FEFCE8' : '#F8FAFC';
  const pillBorder = isGold ? '#FEF08A' : '#E2E8F0';
  const priceColor = isGold ? '#854D0E' : '#1E293B';

  return (
    <View style={styles.tickerWrapper}>
      <Animated.View 
        {...panResponder.panHandlers}
        style={[
          styles.tickerPill, 
          { 
            opacity: fadeAnim,
            transform: [{ translateX: slideAnim }],
            backgroundColor: pillBg,
            borderColor: pillBorder
          }
        ]}
      >
        <View style={styles.indicatorWrap}>
          <Animated.View style={[styles.liveDot, { opacity: pulseAnim }]} />
        </View>
        <View style={styles.priceContainer}>
          <Text style={[styles.tickerPrice, { color: priceColor }]} numberOfLines={1}>
            ₹{currentPrice?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Text>
          <Text style={styles.tickerSuffix} numberOfLines={1}>/gm • live</Text>
        </View>
      </Animated.View>
    </View>
  );
};

const Header = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => (
  <View style={styles.header}>
    <TouchableOpacity 
      style={styles.headerIconBtn} 
      onPress={() => onNavigate && onNavigate('Profile')}
    >
      <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#F0F0F0', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <User size={18} color={COLORS.textPrimary} strokeWidth={2} />
      </View>
    </TouchableOpacity>
    
    <View style={styles.headerCenter}>
      <LiveRateTicker />
    </View>
    <View style={styles.headerRight}>
      <TouchableOpacity style={styles.headerIconBtn}>
        <View style={styles.walletIconWrap}>
          <Wallet size={18} color={COLORS.textPrimary} strokeWidth={2} />
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.headerIconBtn}>
        <Bell size={18} color={COLORS.textPrimary} strokeWidth={2} />
      </TouchableOpacity>
    </View>
  </View>
);

// ─── Greeting ─────────────────────────────────────────────────────────────────
const Greeting = () => (
  <View style={styles.greetingSection}>
    <Text style={styles.greetingSmall}>Hey Venu! 👋</Text>
    <Text style={styles.greetingTitle}>Let's Start Saving</Text>
    <Text style={styles.greetingSubtitle}>Build your gold wealth consistently</Text>
  </View>
);

// ─── Balance Card ─────────────────────────────────────────────────────────────
const BalanceCard = ({ onNavigate, activeTab, onTabChange }: { 
  onNavigate?: (screen: string, params?: any) => void, 
  activeTab: 'gold' | 'silver',
  onTabChange: (tab: 'gold' | 'silver') => void
}) => {
  const [balances, setBalances] = useState({ gold: 0, silver: 0 });

  useEffect(() => {
    const unsubscribe = walletService.subscribe(setBalances);
    return unsubscribe;
  }, []);

  const currentBalance = balances[activeTab].toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const handleStartSaving = () => {
    onNavigate?.(`BuyMetal_${activeTab.toUpperCase()}`, {
      metalType: activeTab.toUpperCase(),
      amount: 1000
    });
  };

  return (
    <View style={styles.balanceCard}>
      {/* Tabs */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'gold' && styles.tabActive]}
          onPress={() => onTabChange('gold')}
        >
          <Text style={[styles.tabText, activeTab === 'gold' && styles.tabTextActive]}>Gold</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'silver' && styles.tabActive]}
          onPress={() => onTabChange('silver')}
        >
          <Text style={[styles.tabText, activeTab === 'silver' && styles.tabTextActive]}>Silver</Text>
        </TouchableOpacity>
      </View>

      {/* Balance row */}
      <View style={styles.balanceRow}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <View style={styles.badgeGreen}>
          <Text style={styles.badgeText}>+8.4%</Text>
        </View>
      </View>
      <Text style={styles.balanceAmount}>₹{currentBalance}</Text>

      {/* Buttons */}
      <View style={styles.balanceBtnRow}>
        <TouchableOpacity style={styles.withdrawBtn} onPress={() => onNavigate && onNavigate('LiquidateAssets')}>
          <CircleMinus size={16} color={COLORS.gold} strokeWidth={2} />
          <Text style={styles.withdrawBtnText}>Withdraw</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.startSavingBtn}
          onPress={handleStartSaving}
          activeOpacity={0.8}
        >
          <CirclePlus size={16} color={COLORS.white} strokeWidth={2} />
          <Text style={styles.startSavingBtnText}>Start Saving</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── Quick Save Slider ────────────────────────────────────────────────────────
const QuickSave = ({ onNavigate }: { onNavigate?: (screen: string, params?: any) => void }) => {
  const [selectedChip, setSelectedChip] = useState(SELECTED_CHIP);
  const sliderAnim = useRef(new Animated.Value(0)).current;
  const [isNavigating, setIsNavigating] = useState(false);

  const selectedAmount = parseInt(AMOUNT_CHIPS[selectedChip].replace(/[^0-9]/g, ''), 10);
  const SLIDER_MAX = SCREEN_WIDTH - 32 - 48 - 12 - 50; // Approximated thumb track bounds width

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !isNavigating,
      onMoveShouldSetPanResponder: () => !isNavigating,
      onPanResponderMove: (_, gestureState) => {
        let newX = gestureState.dx;
        if (newX < 0) newX = 0;
        if (newX > SLIDER_MAX) newX = SLIDER_MAX;
        sliderAnim.setValue(newX);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > SLIDER_MAX * 0.9) {
          // Success Swipe
          Animated.timing(sliderAnim, {
            toValue: SLIDER_MAX,
            duration: 100,
            useNativeDriver: true,
          }).start(() => {
            setIsNavigating(true);
            onNavigate?.('BuyMetal_GOLD', {
              metalType: 'GOLD',
              amount: selectedAmount || 2000,
            });
            // Reset after delay
            setTimeout(() => {
              sliderAnim.setValue(0);
              setIsNavigating(false);
            }, 500);
          });
        } else {
          // Snap back
          Animated.spring(sliderAnim, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>QUICK SAVE</Text>
      <View style={styles.quickSaveCard}>
        <Text style={styles.quickSaveTitle}>Swipe to Save in gold</Text>
        <Text style={styles.quickSaveSubtitle}>Instantly move money to your secure vault</Text>

        {/* Slider */}
        <View style={styles.sliderContainer}>
          <Animated.View 
            style={[styles.sliderThumb, { transform: [{ translateX: sliderAnim }] }]}
            {...panResponder.panHandlers}
          >
            <View style={styles.sliderThumbInner}>
              <Coins size={18} color={COLORS.white} strokeWidth={2} />
            </View>
          </Animated.View>
          <View style={styles.sliderTextCenter}>
            <Text style={styles.sliderText}>Slide to Invest ₹{selectedAmount.toLocaleString()}</Text>
          </View>
          <View style={styles.sliderEnd}>
            <Lock size={15} color={COLORS.textMuted} strokeWidth={2} />
          </View>
        </View>

        {/* Amount chips */}
        <View style={styles.chipRow}>
          {AMOUNT_CHIPS.map((chip, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.chip, selectedChip === idx && styles.chipActive]}
              onPress={() => setSelectedChip(idx)}
            >
              <Text style={[styles.chipText, selectedChip === idx && styles.chipTextActive]}>
                {chip}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};


// ─── Saving Plans ─────────────────────────────────────────────────────────────
const PlanIcon = ({ color, bg }: { color: string; bg: string }) => (
  <View style={[styles.planIconWrap, { backgroundColor: bg }]}>
    <View style={[styles.planIconInner, { borderColor: color }]}>
      <View style={[styles.planIconDot, { backgroundColor: color }]} />
    </View>
  </View>
);

const SavingPlans = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => (
  <View style={[styles.section, { paddingHorizontal: 16 }]}>
    <Text style={styles.savingPlansTitle}>
      <Text style={{ color: COLORS.gold }}>Gold </Text>
      <Text style={{ color: COLORS.textPrimary }}>Saving Plans</Text>
    </Text>
    {SAVING_PLANS.map((plan, idx) => {
      const targetScreen = plan.id === 1 ? 'DailySave' : plan.id === 2 ? 'WeeklySave' : 'MonthlySave';
      return (
        <TouchableOpacity 
          key={plan.id} 
          style={styles.planCard}
          onPress={() => onNavigate && onNavigate(targetScreen)}
        >
          <View style={[styles.planIconWrap, { backgroundColor: plan.iconBg }]}>
            <CalendarIcon color={plan.iconColor} />
          </View>
          <View style={styles.planText}>
            <Text style={styles.planTitle}>{plan.title}</Text>
            <Text style={styles.planSubtitle}>{plan.subtitle}</Text>
          </View>
          <ChevronRight size={16} color={COLORS.textMuted} strokeWidth={2} />
        </TouchableOpacity>
      );
    })}
  </View>
);

const CalendarIcon = ({ color }: { color: string }) => (
  <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
    <View style={{
      width: 18, height: 16, borderRadius: 3, borderWidth: 1.5,
      borderColor: color, alignItems: 'center', justifyContent: 'center',
    }}>
      <View style={{ flexDirection: 'row', gap: 2, marginTop: -1 }}>
        <View style={{ width: 2, height: 5, backgroundColor: color, borderRadius: 1 }} />
        <View style={{ width: 2, height: 5, backgroundColor: color, borderRadius: 1 }} />
      </View>
    </View>
  </View>
);

// ─── Referral Banner ──────────────────────────────────────────────────────────
const ReferralBanner = () => (
  <View style={styles.referralCard}>
    <Text style={styles.referralBgText}>silvra</Text>
    <Text style={styles.referralTitle}>
      Grow Together with{' '}
      <Text style={{ color: COLORS.gold }}>Silvra</Text>
    </Text>
    <Text style={styles.referralSubtitle}>
      Turn your connections into gold. Invite{'\n'}friends and build wealth side by side.
    </Text>
    <TouchableOpacity style={styles.referralBtn}>
      <Text style={styles.referralBtnText}>Start Referring, Start Earning →</Text>
    </TouchableOpacity>
  </View>
);

// ─── Recommended ─────────────────────────────────────────────────────────────
const Recommended = () => (
  <View style={[styles.section, { paddingHorizontal: 16 }]}>
    <Text style={styles.recommendedTitle}>Recommended for you</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.articlesScroll}>
      {/* Article card 1 */}
      <View style={styles.articleCard}>
        <View style={[styles.articleImgBox, { backgroundColor: '#EDE8DC' }]}>
          <Text style={styles.articleImgText}>INSIGHT</Text>
        </View>
        <View style={styles.articleBody}>
          <View style={[styles.articleTag, { borderColor: COLORS.gold }]}>
            <Text style={[styles.articleTagText, { color: COLORS.gold }]}>ARTICLE</Text>
          </View>
          <Text style={styles.articleTitle} numberOfLines={2}>
            Top 5 Tech Stocks to Watch in Q3 2024
          </Text>
          <Text style={styles.articleDesc} numberOfLines={2}>
            Understand how the latest AI developments are shaping the market...
          </Text>
        </View>
      </View>

      {/* Article card 2 */}
      <View style={[styles.articleCard, { marginLeft: 12 }]}>
        <View style={[styles.articleImgBox, { backgroundColor: '#C8D8C4', justifyContent: 'flex-end', alignItems: 'flex-end' }]}>
          <View style={{ width: 60, height: 60, backgroundColor: '#8AAB84', borderRadius: 8, margin: 8 }} />
        </View>
        <View style={styles.articleBody}>
          <View style={[styles.articleTag, { borderColor: COLORS.green }]}>
            <Text style={[styles.articleTagText, { color: COLORS.green }]}>INVEST</Text>
          </View>
          <Text style={styles.articleTitle} numberOfLines={2}>
            New Su...
          </Text>
          <Text style={styles.articleDesc} numberOfLines={2}>
            Invest in energy n...
          </Text>
        </View>
      </View>
    </ScrollView>
  </View>
);



// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function GoldSavingsScreen({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  const [activeTab, setActiveTab] = useState<'gold' | 'silver'>('gold');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Header onNavigate={onNavigate} />
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Greeting />
        <View style={styles.balanceSection}>
          <BalanceCard onNavigate={onNavigate} activeTab={activeTab} onTabChange={setActiveTab} />
        </View>

        {/* Quick Save Section */}
        <QuickSave onNavigate={onNavigate} />
        <QuickActions onNavigate={onNavigate} />
        <SavingPlans onNavigate={onNavigate} />
        <ReferralBanner />
        <Recommended />
        <View style={{ height: 8 }} />
        <SupportSection />
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 0,
  },
  headerIconBtn: {
    padding: 4,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tickerWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  miniTab: {
    paddingHorizontal: 6,
  },
  miniText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  miniDivider: {
    width: 1,
    height: 8,
    backgroundColor: '#E5E7EB',
  },
  tickerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 14,
    paddingVertical: 7,
    borderRadius: 24,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    flexWrap: 'nowrap',
    minWidth: 160,
  },
  indicatorWrap: {
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#EF4444', 
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'nowrap',
  },
  tickerPrice: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  tickerSuffix: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: 4,
    opacity: 0.6,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  walletIconWrap: {
    position: 'relative',
  },

  // Greeting
  greetingSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  greetingSmall: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '400',
    marginBottom: 2,
  },
  greetingTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  greetingSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 3,
    fontWeight: '400',
  },

  // Balance Card
  balanceSection: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  balanceCard: {
    backgroundColor: COLORS.goldBgCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8D8A0',
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#EFE3B8',
    borderRadius: 20,
    padding: 3,
    alignSelf: 'flex-start',
    marginBottom: 14,
  },
  tab: {
    paddingHorizontal: 18,
    paddingVertical: 5,
    borderRadius: 16,
  },
  tabActive: {
    backgroundColor: COLORS.gold,
    shadowColor: COLORS.gold,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  tabText: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  tabTextActive: {
    color: COLORS.white,
    fontWeight: '700',
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  balanceLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  badgeGreen: {
    backgroundColor: COLORS.greenBg,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 11,
    color: COLORS.green,
    fontWeight: '700',
  },
  balanceAmount: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  balanceBtnRow: {
    flexDirection: 'row',
    gap: 12,
  },
  withdrawBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    backgroundColor: 'transparent',
  },
  withdrawBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gold,
  },
  startSavingBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 24,
    backgroundColor: COLORS.gold,
    shadowColor: COLORS.gold,
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  startSavingBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },

  // Section shared
  section: {
    paddingHorizontal: 16,
    marginTop: 32,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 1.5,
    marginBottom: 16,
  },

  // Quick Save
  quickSaveCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  quickSaveTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 3,
  },
  quickSaveSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 16,
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F0E4',
    borderRadius: 30,
    height: 52,
    paddingHorizontal: 4,
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  sliderThumb: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold,
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    zIndex: 2,
  },
  sliderThumbInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderTextCenter: {
    flex: 1,
    alignItems: 'center',
  },
  sliderText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  sliderEnd: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EDE7D4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  chipActive: {
    borderColor: COLORS.gold,
    backgroundColor: '#FEF9EC',
  },
  chipText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  chipTextActive: {
    color: COLORS.gold,
    fontWeight: '700',
  },

  // Quick Actions
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionItem: {
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  actionIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
  },
  silverIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#C0C0C0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  silverInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#D8D8D8',
  },

  // Saving Plans
  savingPlansTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  planIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  planIconInner: {
    width: 22,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planIconDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  planText: {
    flex: 1,
  },
  planTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  planSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
  },

  // Referral
  referralCard: {
    marginHorizontal: 16,
    marginTop: 32,
    marginBottom: 8,
    backgroundColor: '#F5EEC8',
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#E8D88C',
  },
  referralBgText: {
    position: 'absolute',
    fontSize: 72,
    fontWeight: '900',
    color: 'rgba(200,168,60,0.10)',
    bottom: -10,
    right: -8,
    letterSpacing: -2,
    textTransform: 'uppercase',
  },
  referralTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 8,
    lineHeight: 26,
  },
  referralSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
    marginBottom: 18,
  },
  referralBtn: {
    backgroundColor: COLORS.gold,
    borderRadius: 28,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: COLORS.gold,
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  referralBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // Recommended
  recommendedTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  articlesScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  articleCard: {
    width: SCREEN_WIDTH * 0.6,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  articleImgBox: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  articleImgText: {
    fontSize: 18,
    fontWeight: '700',
    color: 'rgba(100,80,40,0.25)',
    letterSpacing: 3,
  },
  articleBody: {
    padding: 12,
  },
  articleTag: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginBottom: 5,
  },
  articleTagText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  articleTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 17,
    marginBottom: 4,
  },
  articleDesc: {
    fontSize: 11,
    color: COLORS.textMuted,
    lineHeight: 15,
  },

  // Contact Support
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    gap: 14,
  },
  supportIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#FEF9C3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  supportTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  supportSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  supportTimeBadge: {
    backgroundColor: '#F0F9EC',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#C8E6C0',
  },
  supportTimeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.green,
  },

  // Partners
  partnersSection: {
    paddingHorizontal: 16,
    marginTop: 32,
    paddingBottom: 16,
  },
  partnersRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 28,
    marginBottom: 20,
    alignItems: 'center',
  },
  partnerItem: {
    alignItems: 'center',
  },
  partnerName: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  partnerRole: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  secureText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  secureSubtext: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 1,
  },

  // Bottom Tag
  bottomTag: {
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 8,
  },
  bottomTagText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
  },

  // Bottom Nav
  bottomNav: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 8,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
    elevation: 8,
  },
  navTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 2,
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  centerTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerTabBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
    marginTop: -16,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
});
