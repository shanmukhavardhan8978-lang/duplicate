import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface RewardCardProps {
  title: string;
  price: string;
  originalPrice?: string;
  image: string;
}

const COLORS = {
  bg: '#0B0B0F',
  cardBg: '#12121A',
  gold: '#D4AF37',
  goldLight: '#F3E5AB',
  white: '#FFFFFF',
  textMuted: '#6B7280',
  border: '#1F1F29',
  buttonBg: '#1A1A24',
};

export default function RewardCard({ title, price, originalPrice, image }: RewardCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        {/* Placeholder for the image */}
        <View style={styles.placeholderImg}>
          <Text style={styles.placeholderText}>Reward</Text>
        </View>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{price}</Text>
          {originalPrice && <Text style={styles.originalPrice}>{originalPrice}</Text>}
        </View>
        <TouchableOpacity style={styles.redeemBtn} activeOpacity={0.8}>
          <Text style={styles.redeemText}>REDEEM</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  imageContainer: {
    height: 100,
    backgroundColor: '#1C1C24',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  placeholderImg: {
    opacity: 0.5,
  },
  placeholderText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  infoContainer: {
    gap: 8,
  },
  title: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    color: COLORS.gold,
    fontSize: 16,
    fontWeight: '700',
  },
  originalPrice: {
    color: COLORS.textMuted,
    fontSize: 12,
    textDecorationLine: 'line-through',
  },
  redeemBtn: {
    backgroundColor: COLORS.buttonBg,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  redeemText: {
    color: COLORS.gold,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
