import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Animated,
  PanResponder,
  Dimensions,
} from 'react-native';
import { X, ChevronRight, TrendingUp, Info } from 'lucide-react-native';
import { getLatestMetalPrices, MetalPriceData } from '../../services/pricingService';
import { CALCULATOR_CONSTANTS, calculateLumpSumMaturity, calculateEstimatedProfit, calculateMetalQuantity, formatCurrency, formatWeight } from '../../utils/calculator';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const AnimatedNumberText = ({ value, formatter, style, animatedStyle }: any) => {
  const [display, setDisplay] = useState(value);
  const anim = useRef(new Animated.Value(value)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: value, duration: 400, useNativeDriver: false }).start();
    const l = anim.addListener(v => setDisplay(v.value));
    return () => anim.removeListener(l);
  }, [value]);
  return <Animated.Text style={[style, animatedStyle]}>{formatter(display)}</Animated.Text>;
};

const COLORS = {
  bg: '#0B0B0F',
  cardBg: '#15151A',
  cardBgLight: '#1C1C24',
  gold: '#D4AF37',
  goldDark: '#997A15',
  goldBg: '#1A1810',
  silver: '#E5E7EB',
  silverDark: '#9CA3AF',
  silverBg: '#10151E',
  navy: '#1E3A8A',
  white: '#FFFFFF',
  textPrimary: '#F1F1F1',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',
  border: '#2A2A35',
  green: '#10B981',
  greenBg: 'rgba(16, 185, 129, 0.15)',
};

const TenureSlider = ({ value, mode, onChange, activeColor }: { value: number, mode: 'Mo'|'Yr', onChange: (val: number) => void, activeColor: string }) => {
  const [trackWidth, setTrackWidth] = useState(0);
  
  const min = 1;
  const max = mode === 'Mo' ? 12 : 5;
  const stepVal = 1;
  const safeValue = Math.min(Math.max(value, min), max);
  
  const pan = useRef(new Animated.Value(0)).current;
  const isDragging = useRef(false);
  const dragStartPos = useRef(0);
  
  const safeValueRef = useRef(safeValue);
  safeValueRef.current = safeValue;
  const trackWidthRef = useRef(trackWidth);
  trackWidthRef.current = trackWidth;
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    if (trackWidth > 0 && !isDragging.current) {
      const p = (safeValue - min) / (max - min);
      const targetPos = p * trackWidth;
      Animated.spring(pan, {
        toValue: targetPos,
        useNativeDriver: false,
        friction: 8,
        tension: 40,
      }).start();
    }
  }, [safeValue, trackWidth, min, max]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        isDragging.current = true;
        const _min = 1;
        const _max = modeRef.current === 'Mo' ? 12 : 5;
        dragStartPos.current = ((safeValueRef.current - _min) / (_max - _min)) * trackWidthRef.current;
      },
      onPanResponderMove: (evt, gestureState) => {
        if (trackWidthRef.current > 0) {
           const _m = modeRef.current;
           const _min = 1;
           const _max = _m === 'Mo' ? 12 : 5;
           const _step = 1;

           let newPos = dragStartPos.current + gestureState.dx;
           newPos = Math.max(0, Math.min(newPos, trackWidthRef.current));
           
           let rawVal = (newPos / trackWidthRef.current) * (_max - _min) + _min;
           let rounded = Math.round(rawVal / _step) * _step;
           const snappedVal = Math.max(_min, Math.min(_max, rounded));
           
           const snapPos = ((snappedVal - _min) / (_max - _min)) * trackWidthRef.current;
           pan.setValue(snapPos);

           if (snappedVal !== safeValueRef.current) {
             onChange(snappedVal);
           }
        }
      },
      onPanResponderRelease: () => {
        isDragging.current = false;
      },
      onPanResponderTerminate: () => {
        isDragging.current = false;
      }
    })
  ).current;

  const renderMarkers = () => {
    const arr = [];
    for(let i = min; i <= max; i += stepVal) arr.push(i);
    return arr.map((m, i) => {
      const p = (m - min) / (max - min);
      const isActive = m === safeValue;
      return (
        <View key={i} style={[sliderStyles.markerWrap, { left: `${p * 100}%` }]}>
          <View style={[sliderStyles.markerTick, isActive && { backgroundColor: activeColor, height: 8, width: 3, borderRadius: 1.5 }]} />
        </View>
      );
    });
  };

  return (
    <View style={sliderStyles.container}>
       <Animated.View style={[sliderStyles.tooltip, { transform: [{ translateX: pan }, { translateX: -20 }], left: 0 }]}>
         <Text style={sliderStyles.tooltipText}>{safeValue} {mode}</Text>
       </Animated.View>
       
       <View 
         style={sliderStyles.track} 
         onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
       >
         <View style={StyleSheet.absoluteFill}>{renderMarkers()}</View>
         <Animated.View style={[sliderStyles.fill, { width: pan, backgroundColor: activeColor }]} />
         <Animated.View 
           style={[sliderStyles.thumb, { borderColor: activeColor, left: pan, transform: [{ translateX: -12 }] }]} 
           {...panResponder.panHandlers}
         >
           <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: activeColor }} />
         </Animated.View>
       </View>
       
       <View style={sliderStyles.labels}>
         <Text style={sliderStyles.labelText}>{min} {mode}</Text>
         <Text style={sliderStyles.labelText}>{max} {mode}</Text>
       </View>
    </View>
  );
};

const sliderStyles = StyleSheet.create({
  container: { marginTop: 32, marginBottom: 8 },
  tooltip: { position: 'absolute', top: -38, backgroundColor: COLORS.cardBgLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', zIndex: 10, minWidth: 44 },
  tooltipText: { color: COLORS.white, fontSize: 13, fontWeight: '700' },
  track: { height: 8, backgroundColor: COLORS.cardBgLight, borderRadius: 4, position: 'relative', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border },
  fill: { height: '100%', borderRadius: 4 },
  thumb: { position: 'absolute', width: 24, height: 24, borderRadius: 12, backgroundColor: COLORS.white, borderWidth: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.4, shadowRadius: 6, elevation: 6, zIndex: 5, alignItems: 'center', justifyContent: 'center' },
  labels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  labelText: { fontSize: 13, color: COLORS.textMuted, fontWeight: '600' },
  markerWrap: { position: 'absolute', height: '100%', justifyContent: 'center', alignItems: 'center', width: 2, marginLeft: -1 },
  markerTick: { width: 2, height: 4, backgroundColor: COLORS.border, borderRadius: 1 },
});

export default function WealthCalculatorScreen({ onBack }: { onBack?: () => void }) {
  const [metal, setMetal] = useState<'GOLD' | 'SILVER'>('GOLD');
  const [amountStr, setAmountStr] = useState('2000');
  const [tenure, setTenure] = useState(12);
  const [tenureMode, setTenureMode] = useState<'Mo' | 'Yr'>('Mo');
  const [prices, setPrices] = useState<{ gold: MetalPriceData; silver: MetalPriceData } | null>(null);

  const toggleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setPrices(getLatestMetalPrices());
  }, []);

  const isGold = metal === 'GOLD';

  useEffect(() => {
    Animated.spring(toggleAnim, {
      toValue: isGold ? 0 : 1,
      useNativeDriver: false,
      friction: 8,
      tension: 50,
    }).start();
  }, [isGold]);

  const handleModeSwitch = (newMode: 'Mo'|'Yr') => {
    if (newMode === tenureMode) return;
    if (newMode === 'Yr' && tenureMode === 'Mo') {
      const newTenure = Math.max(1, Math.round(tenure / 12));
      setTenure(Math.min(5, newTenure));
    } else if (newMode === 'Mo' && tenureMode === 'Yr') {
      const newTenure = tenure * 12;
      setTenure(Math.min(12, newTenure));
    }
    setTenureMode(newMode);
  };

  const activeColor = isGold ? COLORS.gold : COLORS.silver;
  const activeBg = isGold ? COLORS.goldBg : COLORS.cardBgLight;
  const currentPrice = isGold ? prices?.gold : prices?.silver;

  const amount = Number(amountStr.replace(/,/g, '')) || 0;
  const months = tenureMode === 'Yr' ? tenure * 12 : tenure;

  // Calculations (Lump Sum Default per instructions)
  const expectedReturn = isGold ? CALCULATOR_CONSTANTS.GOLD_EXPECTED_RETURN : CALCULATOR_CONSTANTS.SILVER_EXPECTED_RETURN;
  const totalInvested = amount;
  const maturityValue = calculateLumpSumMaturity(amount, months, expectedReturn);
  const profit = calculateEstimatedProfit(maturityValue, totalInvested);
  const quantity = calculateMetalQuantity(totalInvested, currentPrice?.pricePerGram || 1);
  const currentWorth = quantity * (currentPrice?.pricePerGram || 0);

  const indicatorLeft = toggleAnim.interpolate({ inputRange: [0, 1], outputRange: ['2%', '50%'] });
  const indicatorColor = toggleAnim.interpolate({ inputRange: [0, 1], outputRange: [COLORS.gold, COLORS.navy] });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.iconBtn}>
          <X color={COLORS.white} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wealth Calculator</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* METAL TOGGLE */}
        <View style={styles.toggleContainer}>
          <View style={styles.togglePill}>
            <Animated.View style={[styles.toggleIndicator, { left: indicatorLeft, backgroundColor: indicatorColor }]} />
            <TouchableOpacity 
              style={styles.toggleBtn}
              onPress={() => setMetal('GOLD')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, isGold && styles.toggleTextActiveGold]}>Gold</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.toggleBtn}
              onPress={() => setMetal('SILVER')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, !isGold && styles.toggleTextActiveSilver]}>Silver</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* PROFIT HIGHLIGHT */}
        <View style={styles.profitSection}>
          <Text style={styles.profitLabel}>Estimated Profit</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[styles.profitValue, { color: activeColor, marginRight: 2 }]}>+₹</Text>
            <AnimatedNumberText value={profit} formatter={formatCurrency} style={styles.profitValue} animatedStyle={{ color: activeColor }} />
          </View>
          <View style={styles.earningChip}>
            <TrendingUp color={COLORS.green} size={14} strokeWidth={3} />
            <Text style={styles.earningText}>Earn ~{expectedReturn}% returns</Text>
          </View>
        </View>

        {/* CALCULATOR CARD */}
        <View style={styles.calcCard}>
          {/* AMOUNT INPUT */}
          <View style={styles.inputRow}>
            <View>
              <Text style={styles.inputLabel}>Investment Amount</Text>
            </View>
            <View style={styles.inputBox}>
              <Text style={styles.rupeeSymbol}>₹</Text>
              <TextInput 
                style={styles.textInput}
                value={amountStr}
                onChangeText={(val) => setAmountStr(val.replace(/[^0-9]/g, ''))}
                keyboardType="numeric"
                maxLength={7}
              />
            </View>
          </View>

          <View style={styles.divider} />

          {/* TENURE */}
          <View style={styles.tenureSection}>
            <View style={styles.tenureHeader}>
              <Text style={styles.inputLabel}>Time Period</Text>
              <View style={styles.tenureControls}>
                <TextInput 
                  style={styles.tenureInput}
                  value={String(tenure)}
                  onChangeText={(val) => setTenure(Number(val.replace(/[^0-9]/g, '')) || 0)}
                  keyboardType="numeric"
                  maxLength={2}
                />
                <View style={styles.tenureModeToggle}>
                  <TouchableOpacity 
                    style={[styles.tModeBtn, tenureMode === 'Mo' && styles.tModeActive]}
                    onPress={() => handleModeSwitch('Mo')}
                  >
                    <Text style={[styles.tModeText, tenureMode === 'Mo' && styles.tModeTextActive]}>Mo</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.tModeBtn, tenureMode === 'Yr' && styles.tModeActive]}
                    onPress={() => handleModeSwitch('Yr')}
                  >
                    <Text style={[styles.tModeText, tenureMode === 'Yr' && styles.tModeTextActive]}>Yr</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            
            {/* REAL DRAGGABLE SLIDER */}
            <TenureSlider 
              value={tenure} 
              mode={tenureMode} 
              onChange={setTenure} 
              activeColor={activeColor}
            />
          </View>
        </View>

        {/* RESULTS GRID */}
        <View style={styles.resultsGrid}>
          <View style={styles.resultCol}>
            <Text style={styles.resultLabel}>Total Invested</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.resultValue}>₹</Text>
              <AnimatedNumberText value={totalInvested} formatter={formatCurrency} style={styles.resultValue} />
            </View>
          </View>
          <View style={styles.resultDivider} />
          <View style={styles.resultCol}>
            <Text style={styles.resultLabel}>Maturity Value</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.resultValueHighlight}>₹</Text>
              <AnimatedNumberText value={maturityValue} formatter={formatCurrency} style={styles.resultValueHighlight} />
            </View>
          </View>
        </View>

        {/* LIVE INFO CARD */}
        <View style={[styles.liveInfoCard, { borderColor: activeColor + '40', backgroundColor: activeBg }]}>
           <View style={styles.liveInfoLeft}>
             <Text style={styles.liveInfoLabel}>Approx. {isGold ? 'Gold' : 'Silver'} Quantity</Text>
             <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
               <AnimatedNumberText value={quantity} formatter={formatWeight} style={styles.liveInfoValue} />
               <Text style={styles.liveInfoValue}> gm</Text>
             </View>
             <Text style={styles.liveInfoSub}>Worth ₹{formatCurrency(currentWorth)} today</Text>
           </View>
           <View style={styles.liveInfoRight}>
             <Text style={styles.liveInfoLabel}>{currentPrice?.purityLabel || `Live Price`}</Text>
             <Text style={styles.liveInfoValue}>₹{formatCurrency(currentPrice?.pricePerGram || 0)}/g</Text>
             <View style={styles.liveBadge}>
               <Text style={styles.liveBadgeText}>LIVE</Text>
             </View>
           </View>
        </View>

        {/* CTA BUTTONS */}
        <View style={styles.ctaContainer}>
          <TouchableOpacity style={[styles.ctaBtnPrimary, { backgroundColor: activeColor }]} activeOpacity={0.8}>
            <Text style={[styles.ctaBtnPrimaryText, { color: isGold ? COLORS.bg : COLORS.white }]}>Start Investing</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 160 }} />
      </ScrollView>

      {/* BOTTOM ACTION BAR (FIXED) */}
      <View style={styles.bottomActionBar}>
        <TouchableOpacity 
          style={[{ flex: 1 }, styles.actionReset]}
          onPress={() => { setAmountStr('2000'); setTenure(12); setTenureMode('Mo'); }}
        >
          <Text style={styles.actionResetText}>RESET</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  iconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  scrollContent: {
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  toggleContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  togglePill: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBgLight,
    borderRadius: 100,
    padding: 4,
    width: 200,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 100,
    zIndex: 2,
  },
  toggleIndicator: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    width: '48%',
    borderRadius: 100,
    zIndex: 1,
  },
  liveInfoSub: {
    fontSize: 12,
    color: COLORS.green,
    fontWeight: '600',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  toggleTextActiveGold: {
    color: COLORS.bg,
    fontWeight: '700',
  },
  toggleTextActiveSilver: {
    color: COLORS.white,
    fontWeight: '700',
  },
  profitSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  profitLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  profitValue: {
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: -1.5,
    marginBottom: 12,
  },
  earningChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.greenBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  earningText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.green,
  },
  calcCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    marginBottom: 24,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBgLight,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    width: 120,
  },
  rupeeSymbol: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
    marginRight: 4,
  },
  textInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
    padding: 0,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },
  tenureSection: {
  },
  tenureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  tenureControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tenureInput: {
    backgroundColor: COLORS.cardBgLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    width: 50,
    height: 36,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  tenureModeToggle: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBgLight,
    borderRadius: 8,
    padding: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tModeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  tModeActive: {
    backgroundColor: COLORS.border,
  },
  tModeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  tModeTextActive: {
    color: COLORS.white,
  },
  sliderTrack: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    position: 'relative',
    marginBottom: 12,
  },
  sliderFill: {
    height: '100%',
    borderRadius: 3,
  },
  sliderThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 4,
    position: 'absolute',
    top: -7,
    marginLeft: -10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sliderLabelText: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  resultsGrid: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    marginBottom: 16,
  },
  resultCol: {
    flex: 1,
    alignItems: 'center',
  },
  resultDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 16,
  },
  resultLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 8,
    fontWeight: '500',
  },
  resultValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.white,
  },
  resultValueHighlight: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.green,
  },
  liveInfoCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  liveInfoLeft: {
    flex: 1,
  },
  liveInfoRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  liveInfoLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  liveInfoValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  liveBadge: {
    backgroundColor: COLORS.greenBg,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 6,
  },
  liveBadgeText: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  ctaContainer: {
    gap: 12,
    marginBottom: 32,
    marginTop: 16,
  },
  ctaBtnPrimary: {
    width: '100%',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaBtnPrimaryText: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  bottomActionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 36,
    backgroundColor: COLORS.bg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 16,
  },
  actionReset: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionResetText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  actionCalculate: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionCalculateText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.8,
  },
});
