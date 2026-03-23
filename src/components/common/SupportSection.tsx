import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, Dimensions } from 'react-native';
import { Headphones, ShieldCheck, Lock } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  gold: '#D4AF37',
  goldLight: '#FFFBEB',
  goldBg: '#FDF6E3',
  textDark: '#111827',
  textSecondary: '#4B5563',
  bgGrey: '#F9FAFB',
  white: '#FFFFFF',
  border: '#E5E7EB',
};

const PARTNERS = [
  { name: 'AUGMONT', role: 'Gold Partner' },
  { name: 'SQUL', role: 'Discovery Partner' },
  { name: 'Paymores', role: '' },
];
const LOOP_PARTNERS = [...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS];

export default function SupportSection() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [contentWidth, setContentWidth] = useState(0);

  useEffect(() => {
    if (contentWidth > 0) {
      const singleSetWidth = contentWidth / 4;
      Animated.loop(
        Animated.timing(scrollX, {
          toValue: -singleSetWidth,
          duration: singleSetWidth * 40,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    }
  }, [contentWidth]);

  return (
    <View style={styles.container}>
      <View style={styles.spacingWrap}>
        <TouchableOpacity style={styles.supportCard} activeOpacity={0.8}>
          <View style={styles.supportIconWrap}>
            <Headphones size={24} color={COLORS.gold} strokeWidth={2.2} />
          </View>
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={styles.supportTitle}>Contact Support</Text>
            <Text style={styles.supportSubtitle}>Need help? We are online</Text>
          </View>
          <View style={styles.supportTimeBadge}>
            <Text style={styles.supportTimeText}>10AM–8PM</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.partnersSection}>
        <View style={styles.tickerContainer}>
          <Animated.View 
            style={[
              styles.tickerRow, 
              { transform: [{ translateX: scrollX }] }
            ]}
            onLayout={(e) => setContentWidth(e.nativeEvent.layout.width)}
          >
            {LOOP_PARTNERS.map((p, idx) => (
              <View key={idx} style={styles.partnerItem}>
                <Text style={styles.partnerName}>{p.name}</Text>
                {p.role ? <Text style={styles.partnerRole}>{p.role}</Text> : null}
              </View>
            ))}
          </Animated.View>
        </View>

        <View style={styles.secureBlock}>
          <View style={styles.secureRow}>
            <ShieldCheck size={18} color={COLORS.gold} strokeWidth={2.5} />
            <Text style={styles.secureText}>100% Secure</Text>
          </View>
          <Text style={styles.secureSubtext}>Safe & Trusted</Text>
        </View>
      </View>

      <View style={styles.bottomTag}>
        <Text style={styles.bottomTagText}>
          <Lock size={12} color={COLORS.textSecondary} strokeWidth={2} /> 
          <Text> Save in </Text>
          <Text style={{ color: COLORS.gold, fontWeight: '700' }}>Gold</Text>
          <Text>, Grow with Confidence...</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 24,
  },
  spacingWrap: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  supportIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.goldLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  supportSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  supportTimeBadge: {
    backgroundColor: COLORS.bgGrey,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  supportTimeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
    letterSpacing: 0.5,
  },
  partnersSection: {
    backgroundColor: COLORS.bgGrey,
    paddingVertical: 24,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  tickerContainer: {
    width: SCREEN_WIDTH,
    overflow: 'hidden',
    height: 40,
    marginBottom: 20,
  },
  tickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  partnerItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 140,
  },
  partnerName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#9CA3AF',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  partnerRole: {
    fontSize: 10,
    color: '#D1D5DB',
    fontWeight: '600',
    marginTop: 4,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  secureBlock: {
    alignItems: 'center',
  },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  secureText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#374151',
    letterSpacing: 0.5,
  },
  secureSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  bottomTag: {
    alignItems: 'center',
    paddingTop: 24,
  },
  bottomTagText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
});
