import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

interface OnboardingSlideProps {
  item: {
    id: string;
    title: string;
    accent: string;
    subtitle: string;
    image: any;
    isLast?: boolean;
  };
}

const COLORS = {
  gold: '#EAB308',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  white: '#FFFFFF',
};

export default function OnboardingSlide({ item }: OnboardingSlideProps) {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
      </View>
      
      <View style={styles.textContainer}>
        <View style={styles.titleWrapper}>
          <Text style={styles.title}>
            {item.title}{' '}
            <Text style={styles.accent}>{item.accent}</Text>
          </Text>
        </View>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: 60,
  },
  imageContainer: {
    width: width * 0.85,
    height: height * 0.45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    paddingHorizontal: 40,
    alignItems: 'center',
  },
  titleWrapper: {
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 40,
  },
  accent: {
    color: COLORS.gold,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
  },
});
