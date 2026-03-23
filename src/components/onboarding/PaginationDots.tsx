import React from 'react';
import { View, StyleSheet } from 'react-native';

interface PaginationDotsProps {
  count: number;
  activeIndex: number;
}

const COLORS = {
  gold: '#EAB308',
  inactive: '#E5E7EB',
};

export default function PaginationDots({ count, activeIndex }: PaginationDotsProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === activeIndex ? styles.activeDot : styles.inactiveDot,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginVertical: 20,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  activeDot: {
    width: 24,
    backgroundColor: COLORS.gold,
  },
  inactiveDot: {
    width: 6,
    backgroundColor: COLORS.inactive,
  },
});
