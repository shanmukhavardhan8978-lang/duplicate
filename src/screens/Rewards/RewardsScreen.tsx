import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, StatusBar, Modal } from 'react-native';
import { ArrowLeft, Coins, Gem, X } from 'lucide-react-native';
import SpinWheel from '../../components/rewards/SpinWheel';
import RewardCard from '../../components/rewards/RewardCard';

const COLORS = {
  bg: '#0B0B0F',
  cardBg: '#12121A',
  gold: '#D4AF37',
  goldDark: '#997A15',
  white: '#FFFFFF',
  textMuted: '#6B7280',
  border: '#1F1F29',
  black: '#000000',
};

const ITEMS = [
  { id: '1', title: '1g 24K Gold Coin', price: '1,500', orig: '2,000', img: 'gold' },
  { id: '2', title: '10g Silver Bar', price: '500', orig: '800', img: 'silver' },
  { id: '3', title: 'Pro Membership', price: '250', orig: '500', img: 'pro' },
  { id: '4', title: '20% Buy Discount', price: '100', img: 'disc' },
];

export default function RewardsScreen({ onBack }: { onBack?: () => void }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [wonPrize, setWonPrize] = useState('');

  const onSpinEnd = (prize: string) => {
    setWonPrize(prize);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={onBack}>
          <ArrowLeft color={COLORS.white} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rewards</Text>
        <View style={styles.coinPill}>
          <Coins color={COLORS.gold} size={14} />
          <Text style={styles.coinText}>1,250</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* REWARD SUMMARY CARD */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryLeft}>
            <Text style={styles.summaryLabel}>TOTAL AURA COINS</Text>
            <Text style={styles.summaryCoins}>1,250 <Text style={styles.summaryPts}>pts</Text></Text>
            <View style={styles.tierPill}>
              <Gem color={COLORS.black} size={12} fill={COLORS.black} />
              <Text style={styles.tierText}>Gold Member</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.historyBtn} activeOpacity={0.8}>
            <Text style={styles.historyBtnText}>HISTORY</Text>
          </TouchableOpacity>
        </View>

        {/* SPIN WHEEL */}
        <SpinWheel onSpinEnd={onSpinEnd} />

        {/* SPEND YOUR REWARDS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Spend Your Rewards</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {ITEMS.map((item) => (
            <View style={styles.gridItem} key={item.id}>
               <RewardCard title={item.title} price={item.price} originalPrice={item.orig} image={item.img} />
            </View>
          ))}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* POPUP MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setModalVisible(false)}>
               <X color={COLORS.textMuted} size={20} />
            </TouchableOpacity>
            <View style={styles.modalIconWrap}>
              <Coins color={COLORS.gold} size={40} />
            </View>
            <Text style={styles.modalTitle}>Congratulations!</Text>
            <Text style={styles.modalDesc}>You won <Text style={{color: COLORS.gold, fontWeight: '700'}}>{wonPrize}</Text>! It has been added to your aura wallet.</Text>
            <TouchableOpacity style={styles.modalCta} onPress={() => setModalVisible(false)} activeOpacity={0.8}>
              <Text style={styles.modalCtaText}>Claim Reward</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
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
  coinPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1A0F',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.goldDark,
    gap: 4,
  },
  coinText: {
    color: COLORS.gold,
    fontWeight: '700',
    fontSize: 13,
  },
  scrollContent: {
    paddingTop: 24,
  },
  summaryCard: {
    marginHorizontal: 16,
    backgroundColor: COLORS.gold,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  summaryLeft: {
    alignItems: 'flex-start',
  },
  summaryLabel: {
    color: '#665314',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  summaryCoins: {
    color: COLORS.black,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
    marginBottom: 8,
  },
  summaryPts: {
    fontSize: 16,
    fontWeight: '600',
    color: '#33290A',
  },
  tierPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  tierText: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: '700',
  },
  historyBtn: {
    backgroundColor: COLORS.black,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  historyBtnText: {
    color: COLORS.gold,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  viewAll: {
    color: COLORS.gold,
    fontSize: 13,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    backgroundColor: COLORS.cardBg,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.goldDark,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 8,
    zIndex: 10,
  },
  modalIconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.4)',
  },
  modalTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 10,
  },
  modalDesc: {
    color: COLORS.textMuted,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  modalCta: {
    backgroundColor: COLORS.gold,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  modalCtaText: {
    color: COLORS.black,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
