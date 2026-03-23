import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Animated,
  StatusBar,
  Image,
} from 'react-native';
import PaginationDots from '../../components/onboarding/PaginationDots';
import { setOnboardingCompleted } from '../../services/onboardingService';

const { width, height } = Dimensions.get('window');

const GOLD = '#EAB308';

// ─── Slide Data ───────────────────────────────────────────────────────────────
interface Slide {
  id: string;
  accentFirst: boolean;   // true = accent text comes first in the heading
  accent: string;
  title: string;
  subtitle: string;
  image: any;
}

const SLIDES: Slide[] = [
  {
    id: '1',
    accentFirst: true,
    accent: 'Faster transfer',
    title: 'of Gold',
    subtitle: 'Send the money from your bank that you want to SILVARA wallat account',
    image: require('../../assets/onboarding/rocket.png'),
  },
  {
    id: '2',
    accentFirst: false,
    accent: 'GOLD\ndelivery in minutes',
    title: 'Get Physical',
    subtitle: 'Send the money from your internet bank that you want to switch to the ekambiá account',
    image: require('../../assets/onboarding/box.png'),
  },
  {
    id: '3',
    accentFirst: false,
    accent: 'Transparency',
    title: 'The peak of',
    subtitle: 'Send the money from your internet bank that you want to switch to the ekambiá account',
    image: require('../../assets/onboarding/jar.png'),
  },
];

// ─── Single Slide ─────────────────────────────────────────────────────────────
function SlideView({ item }: { item: Slide }) {
  return (
    <View style={slideStyles.container}>
      {/* Image */}
      <View style={slideStyles.imageBox}>
        <Image source={item.image} style={slideStyles.image} resizeMode="cover" />
      </View>

      {/* Text */}
      <View style={slideStyles.textArea}>
        <Text style={slideStyles.heading}>
          {item.accentFirst ? (
            <>
              <Text style={slideStyles.accent}>{item.accent}{'\n'}</Text>
              <Text style={slideStyles.title}>{item.title}</Text>
            </>
          ) : (
            <>
              <Text style={slideStyles.title}>{item.title} </Text>
              <Text style={slideStyles.accent}>{item.accent}</Text>
            </>
          )}
        </Text>
        <Text style={slideStyles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );
}

const slideStyles = StyleSheet.create({
  container: {
    width,
    flex: 1,
  },
  imageBox: {
    width: width * 0.88,
    aspectRatio: 1,
    alignSelf: 'center',
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 16,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textArea: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 28,
  },
  heading: {
    fontSize: 34,
    lineHeight: 42,
    marginBottom: 16,
  },
  accent: {
    color: GOLD,
    fontWeight: '800',
  },
  title: {
    color: '#111827',
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    lineHeight: 23,
    textAlign: 'center',
    paddingHorizontal: 4,
  },
});

// ─── Main Screen ──────────────────────────────────────────────────────────────
interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    } else {
      handleFinish();
    }
  };

  const handleFinish = async () => {
    await setOnboardingCompleted();
    onComplete();
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems[0]) setActiveIndex(viewableItems[0].index);
  }).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 50 }).current;

  const isLast = activeIndex === SLIDES.length - 1;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* Brand header */}
      <View style={styles.header}>
        <Text style={styles.logo}>SILVARA</Text>
      </View>

      {/* Carousel */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={({ item }) => <SlideView item={item} />}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        keyExtractor={(item) => item.id}
        scrollEventThrottle={16}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <PaginationDots
          count={SLIDES.length + 1}   /* +1 for IntroSwipeScreen */
          activeIndex={activeIndex + 1}
        />
        <GoldButton label={isLast ? 'Get Started' : 'Next'} onPress={handleNext} />
      </View>
    </SafeAreaView>
  );
}

// ─── Gold CTA Button ─────────────────────────────────────────────────────────
function GoldButton({ label, onPress }: { label: string; onPress: () => void }) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () =>
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 50 }).start();
  const handlePressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();

  return (
    <Animated.View style={{ transform: [{ scale }], width: width * 0.85, marginTop: 8 }}>
      <TouchableOpacity
        style={btnStyles.btn}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <Text style={btnStyles.text}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const btnStyles = StyleSheet.create({
  btn: {
    height: 54,
    borderRadius: 27,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D4AF37',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  text: {
    color: '#111827',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  logo: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 4,
    color: '#000000',
  },
  footer: {
    paddingBottom: 36,
    alignItems: 'center',
    gap: 4,
  },
});
