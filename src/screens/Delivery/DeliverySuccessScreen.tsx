import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { ShieldCheck, User, MapPin, Receipt, ChevronRight, CheckCircle2 } from 'lucide-react-native';

const COLORS = {
  background: '#F9FAFB',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#EAB308',
  white: '#FFFFFF',
  green: '#10B981',
  greenLight: '#ECFDF5',
};

export default function DeliverySuccessScreen({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.menuBtn}>
          <View style={styles.menuLine} />
          <View style={[styles.menuLine, { width: 14 }]} />
        </View>
        <Text style={styles.headerTitle}>SILVRA</Text>
        <TouchableOpacity style={styles.profileBtn}>
          <View style={styles.profileImgPlaceholder} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* SUCCESS HERO */}
        <View style={styles.successHero}>
          <View style={styles.checkIconContainer}>
            <CheckCircle2 size={64} color={COLORS.green} strokeWidth={1.5} />
          </View>
          <Text style={styles.heroTitle}>Delivered Successfully</Text>
          <Text style={styles.heroSubtitle}>
            Your 24K Gold has been delivered securely to your registered address.
          </Text>
        </View>

        {/* TRUST BADGES */}
        <View style={styles.badgesRow}>
          <View style={styles.badgeCard}>
            <ShieldCheck size={18} color="#854D0E" strokeWidth={2.5} />
            <Text style={styles.badgeText}>FULLY INSURED</Text>
          </View>
          <View style={styles.badgeCard}>
            <View style={styles.penIcon} />
            <Text style={styles.badgeText}>HAND-DELIVERED SIGNATURE</Text>
          </View>
        </View>

        {/* ORDER DETAIL CARD */}
        <View style={styles.orderCard}>
          <View style={styles.orderHeader}>
            <View style={styles.assetGroup}>
              <Text style={styles.label}>ASSET CLASS</Text>
              <View style={styles.assetRow}>
                <View style={styles.assetChip}>
                  <Text style={styles.assetChipText}>24K Gold</Text>
                </View>
                <Text style={styles.weightText}>10.00 gm</Text>
              </View>
            </View>
            <View style={styles.goldPentagon} />
          </View>

          <View style={styles.orderInfoItem}>
            <Text style={styles.label}>ORDER ID</Text>
            <Text style={styles.orderId}>SV-8829-XPL02</Text>
          </View>

          <View style={styles.orderInfoItem}>
            <Text style={styles.label}>DELIVERED TO</Text>
            <Text style={styles.addressText}>
              1224 Berkeley Square, Mayfair{'\n'}London, W1J 6EB
            </Text>
          </View>
        </View>

        {/* MAP VISUAL CARD */}
        <View style={styles.mapVisualCard}>
          <View style={styles.mapGraphic}>
            <View style={styles.mapPinContainer}>
              <MapPin size={48} color="rgba(16, 185, 129, 0.4)" fill="rgba(16, 185, 129, 0.2)" />
            </View>
          </View>
          <View style={styles.dropOffLabel}>
            <MapPin size={14} color="#065F46" />
            <Text style={styles.dropOffText}>SECURE DROP-OFF POINT</Text>
          </View>
        </View>

        {/* ACTIONS */}
        <TouchableOpacity 
          style={styles.primaryBtn}
          onPress={() => onNavigate?.('Home')}
        >
          <Text style={styles.primaryBtnText}>VIEW PORTFOLIO</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn}>
          <Receipt size={16} color={COLORS.textSecondary} />
          <Text style={styles.secondaryBtnText}>Download Receipt</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    gap: 5,
  },
  menuLine: {
    height: 2.5,
    width: 22,
    backgroundColor: COLORS.textPrimary,
    borderRadius: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.gold,
    letterSpacing: 2,
  },
  profileBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FDE6D2',
    overflow: 'hidden',
  },
  profileImgPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F7CDB1',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  successHero: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 40,
  },
  checkIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  badgeCard: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#854D0E',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  penIcon: {
    width: 20,
    height: 2,
    backgroundColor: '#854D0E',
    transform: [{ rotate: '-45deg' }],
  },
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    marginBottom: 20,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  assetGroup: {
    flex: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  assetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  assetChip: {
    backgroundColor: '#FEF9C3',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  assetChipText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#854D0E',
  },
  weightText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  goldPentagon: {
    width: 32,
    height: 32,
    backgroundColor: '#EAB308',
    borderRadius: 6,
    transform: [{ rotate: '18deg' }],
  },
  orderInfoItem: {
    marginBottom: 20,
  },
  orderId: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  addressText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
    lineHeight: 20,
  },
  mapVisualCard: {
    height: 200,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#B4D3C2',
    marginBottom: 40,
  },
  mapGraphic: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPinContainer: {
    transform: [{ scale: 2 }],
  },
  dropOffLabel: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    height: 48,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 8,
  },
  dropOffText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#065F46',
    letterSpacing: 1,
  },
  primaryBtn: {
    backgroundColor: COLORS.gold,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 1,
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textDecorationLine: 'underline',
  },
});
