import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface BrandLogoBlockProps {
  size?: number;
}

export default function BrandLogoBlock({ size = 80 }: BrandLogoBlockProps) {
  return (
    <View style={[styles.coin, { width: size, height: size, borderRadius: size / 2 }]}>
      <View style={[styles.inner, { width: size * 0.78, height: size * 0.78, borderRadius: size / 2 }]}>
        <Text style={[styles.letter, { fontSize: size * 0.44 }]}>S</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  coin: {
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D4AF37',
    shadowOpacity: 0.5,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  inner: {
    backgroundColor: '#C5A028',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#EAC84B',
  },
  letter: {
    color: '#FFF8E1',
    fontWeight: '900',
    letterSpacing: -1,
  },
});
