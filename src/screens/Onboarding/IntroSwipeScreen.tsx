import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Animated,
  PanResponder,
  Image,
} from 'react-native';
import { ChevronRight } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const SWIPE_TRACK_WIDTH = width * 0.82;
const THUMB_SIZE = 58;
const SWIPE_RANGE = SWIPE_TRACK_WIDTH - THUMB_SIZE - 8;

const GOLD = '#EAB308';
const GOLD_LIGHT = '#FEF9C3';

// ─── Decorative Shapes ────────────────────────────────────────────────────────
const Ring = ({
  size,
  top,
  left,
  right,
  bottom,
  filled = false,
}: {
  size: number;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
  filled?: boolean;
}) => (
  <View
    style={{
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: size / 2,
      top,
      left,
      right,
      bottom,
      borderWidth: filled ? 0 : 2.5,
      borderColor: GOLD,
      backgroundColor: filled ? '#111' : 'transparent',
    }}
  />
);

const CapsuleCard = () => (
  <View
    style={{
      position: 'absolute',
      top: height * 0.06,
      alignSelf: 'center',
      width: 80,
      height: 145,
      borderRadius: 40,
      borderWidth: 3,
      borderColor: GOLD,
      backgroundColor: '#fff',
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: GOLD,
      shadowOpacity: 0.18,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 6 },
      elevation: 6,
    }}
  >
    {/* Hand icon from Lucide — placeholder with view */}
    <View
      style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: GOLD_LIGHT,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ fontSize: 20 }}>🤲</Text>
    </View>
  </View>
);

// ─── Swipe Track ──────────────────────────────────────────────────────────────
function SwipeTrack({ onComplete }: { onComplete: () => void }) {
  const pan = useRef(new Animated.Value(0)).current;
  const hasCompleted = useRef(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !hasCompleted.current,
      onMoveShouldSetPanResponder: () => !hasCompleted.current,
      onPanResponderMove: (_, g) => {
        const clamped = Math.max(0, Math.min(g.dx, SWIPE_RANGE));
        pan.setValue(clamped);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dx >= SWIPE_RANGE * 0.8) {
          hasCompleted.current = true;
          Animated.timing(pan, {
            toValue: SWIPE_RANGE,
            duration: 180,
            useNativeDriver: true,
          }).start(() => onComplete());
        } else {
          Animated.spring(pan, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  return (
    <View style={swipeStyles.wrapper}>
      <View style={swipeStyles.track}>
        <Text style={swipeStyles.label}>Swipe To Get Started</Text>
        <Animated.View
          style={[swipeStyles.thumb, { transform: [{ translateX: pan }] }]}
          {...panResponder.panHandlers}
        >
          <View style={swipeStyles.iconBox}>
            <ChevronRight size={22} color="#fff" strokeWidth={3} />
            <ChevronRight size={22} color="#fff" strokeWidth={3} style={{ marginLeft: -14 }} />
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

const swipeStyles = StyleSheet.create({
  wrapper: {
    width: SWIPE_TRACK_WIDTH,
    height: 66,
    backgroundColor: '#fff',
    borderRadius: 33,
    justifyContent: 'center',
    paddingHorizontal: 4,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  track: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#94A3B8',
    marginLeft: THUMB_SIZE / 2,
  },
  thumb: {
    position: 'absolute',
    left: 0,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: GOLD,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: GOLD,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  iconBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// ─── Pagination Dots ──────────────────────────────────────────────────────────
const PaginationDots = ({ count, active }: { count: number; active: number }) => (
  <View style={{ flexDirection: 'row', gap: 6, marginBottom: 28 }}>
    {Array.from({ length: count }).map((_, i) => (
      <View
        key={i}
        style={{
          width: i === active ? 24 : 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: i === active ? GOLD : '#E2E8F0',
        }}
      />
    ))}
  </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────
interface IntroSwipeScreenProps {
  onComplete: () => void;
}

export default function IntroSwipeScreen({ onComplete }: IntroSwipeScreenProps) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* Illustration area */}
      <View style={styles.illustrationArea}>
        {/* Decorative circles */}
        <Ring size={72} top={height * 0.01} left={-20} />
        <Ring size={50} top={height * 0.14} left={10} />
        <Ring size={18} top={height * 0.01} right={40} filled />

        {/* Central capsule card */}
        <CapsuleCard />
      </View>

      {/* Text content */}
      <View style={styles.textArea}>
        <Text style={styles.heading}>
          Easy ways to{'\n'}
          <Text style={styles.headingBold}>manage your{'\n'}finances</Text>
        </Text>
        <Text style={styles.subtitle}>
          Smart tools to track, save and grow{'\n'}your wealth in one place.
        </Text>
      </View>

      {/* Footer: swipe + dots */}
      <View style={styles.footer}>
        <SwipeTrack onComplete={onComplete} />
        <View style={{ height: 24 }} />
        <PaginationDots count={4} active={0} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  illustrationArea: {
    height: height * 0.42,
    backgroundColor: '#F0F7F4',
    position: 'relative',
    alignItems: 'center',
    overflow: 'hidden',
  },
  textArea: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 32,
  },
  heading: {
    fontSize: 32,
    fontWeight: '400',
    color: '#1E293B',
    lineHeight: 40,
    marginBottom: 16,
  },
  headingBold: {
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 12,
  },
});
