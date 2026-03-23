import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Animated, Easing } from 'react-native';
import Svg, { G, Path, Circle, Text as SvgText } from 'react-native-svg';

const { width } = Dimensions.get('window');
const WHEEL_SIZE = width * 1.1;
const RADIUS = WHEEL_SIZE / 2;

const COLORS = {
  gold: '#D4AF37',
  goldDark: '#997A15',
  dark: '#0B0B0F',
  segmentAlt: '#1A1A24',
  textMuted: '#6B7280',
  white: '#FFFFFF',
};

const PRIZES = [
  '10 Coins', 'Discount', '50 Coins', 'Try Again', 
  '25 Coins', 'Gold Bonus', '100 Coins', 'Silver'
];

interface SpinWheelProps {
  onSpinEnd: (prize: string) => void;
}

export default function SpinWheel({ onSpinEnd }: SpinWheelProps) {
  const [spinning, setSpinning] = useState(false);
  const spinValue = useRef(new Animated.Value(0)).current;
  const currentRotation = useRef(0);

  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent) * RADIUS;
    const y = Math.sin(2 * Math.PI * percent) * RADIUS;
    return [x, y];
  };

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    
    const prizeIndex = Math.floor(Math.random() * PRIZES.length);
    const sliceAngle = 360 / PRIZES.length;
    
    const targetAngle = 360 - (prizeIndex * sliceAngle + sliceAngle / 2);
    const spins = 6;
    const finalRotation = currentRotation.current + (spins * 360) + targetAngle - (currentRotation.current % 360);

    Animated.timing(spinValue, {
      toValue: finalRotation,
      duration: 5000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        currentRotation.current = finalRotation;
        setSpinning(false);
        onSpinEnd(PRIZES[prizeIndex]);
      }
    });
  };

  const spinInterpolate = spinValue.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg']
  });

  const animatedStyle = {
    transform: [{ rotate: spinInterpolate }]
  };

  return (
    <View style={styles.container}>
      <View style={styles.wheelWrapper}>
        <Animated.View style={[styles.wheelContainer, animatedStyle]}>
          <Svg width={WHEEL_SIZE} height={WHEEL_SIZE} viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}>
            <G x={RADIUS} y={RADIUS}>
              {PRIZES.map((prize, i) => {
                const percent = 1 / PRIZES.length;
                const [startX, startY] = getCoordinatesForPercent(i * percent);
                const [endX, endY] = getCoordinatesForPercent((i + 1) * percent);
                const largeArcFlag = percent > 0.5 ? 1 : 0;
                const pathData = [
                  `M ${startX} ${startY}`,
                  `A ${RADIUS} ${RADIUS} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
                  `L 0 0`,
                ].join(' ');

                const isAlt = i % 2 !== 0;
                
                const midAngle = (i + 0.5) * percent * 2 * Math.PI;
                const textRadius = RADIUS * 0.7;
                const textX = Math.cos(midAngle) * textRadius;
                const textY = Math.sin(midAngle) * textRadius;
                const textRotation = (midAngle * 180) / Math.PI;

                return (
                  <G key={i}>
                    <Path d={pathData} fill={isAlt ? COLORS.dark : COLORS.segmentAlt} stroke={COLORS.gold} strokeWidth="2" />
                    <SvgText
                      x={textX}
                      y={textY}
                      fill={COLORS.gold}
                      fontSize="14"
                      fontWeight="bold"
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                    >
                      {prize}
                    </SvgText>
                  </G>
                );
              })}
              <Circle cx="0" cy="0" r="36" fill={COLORS.goldDark} />
              <Circle cx="0" cy="0" r="28" fill={COLORS.dark} />
              <Circle cx="0" cy="0" r="12" fill={COLORS.gold} />
              <Circle cx="0" cy="0" r="4" fill={COLORS.dark} />
              <Circle cx="0" cy="0" r={RADIUS - 4} fill="none" stroke={COLORS.gold} strokeWidth="12" />
              <Circle cx="0" cy="0" r={RADIUS - 8} fill="none" stroke={COLORS.dark} strokeWidth="2" />
            </G>
          </Svg>
        </Animated.View>
        
        <View style={styles.pointer}>
           <Svg width="40" height="40" viewBox="0 0 40 40">
             <Path d="M 40,20 L 10,5 L 10,35 Z" fill={COLORS.white} />
             <Path d="M 40,20 L 10,5 L 10,35 Z" fill="none" stroke={COLORS.gold} strokeWidth="2" />
           </Svg>
        </View>
      </View>

      <View style={styles.rightContent}>
        <Text style={styles.spinTitle}>DAILY SPIN & WIN</Text>
        <Text style={styles.spinSubtitle}>Spin the wheel every 24 hours to win Aura Coins and exclusive rewards.</Text>
        <TouchableOpacity 
          style={[styles.spinBtn, spinning && styles.spinBtnDisabled]} 
          onPress={handleSpin}
          disabled={spinning}
          activeOpacity={0.8}
        >
          <Text style={styles.spinBtnText}>{spinning ? 'SPINNING...' : 'SPIN NOW'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 320,
    marginVertical: 24,
    overflow: 'hidden',
  },
  wheelWrapper: {
    width: WHEEL_SIZE * 0.45,
    height: WHEEL_SIZE,
    position: 'relative',
    left: -WHEEL_SIZE * 0.4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wheelContainer: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  pointer: {
    position: 'absolute',
    right: -20,
    top: '50%',
    marginTop: -20,
    shadowColor: COLORS.gold,
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  rightContent: {
    flex: 1,
    paddingRight: 16,
    paddingLeft: 12,
    justifyContent: 'center',
  },
  spinTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  spinSubtitle: {
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 24,
  },
  spinBtn: {
    backgroundColor: COLORS.gold,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  spinBtnDisabled: {
    backgroundColor: COLORS.goldDark,
    opacity: 0.7,
  },
  spinBtnText: {
    color: COLORS.dark,
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 0.8,
  },
});
