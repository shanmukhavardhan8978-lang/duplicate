import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import {
  ArrowLeft,
  ArrowDownRight,
  ArrowUpRight,
  Search,
} from 'lucide-react-native';

import { API_DATA } from '../../services/apiMockData';
import SmoothGraph from '../../components/invest/SmoothGraph';

const COLORS = {
  bg: '#0B0B0F',
  bgCard: '#15151A',
  bgCardLight: '#1C1C24',
  gold: '#D4AF37',
  goldText: '#E6C852',
  silver: '#E5E7EB',
  white: '#FFFFFF',
  textPrimary: '#F1F1F1',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',
  green: '#10B981',
  greenBg: 'rgba(16, 185, 129, 0.15)',
  red: '#EF4444',
  redBg: 'rgba(239, 68, 68, 0.15)',
  border: '#2A2A35',
};

const TIME_FILTERS = ['1D', '1W', '1M', '1Y', 'ALL'];

export default function InvestScreen({ onBack, onNavigate }: { onBack?: () => void, onNavigate?: (screen: string, params?: any) => void }) {
  const [metal, setMetal] = useState<'GOLD' | 'SILVER'>('GOLD');
  const [activeFilter, setActiveFilter] = useState('1M');
  const [data, setData] = useState(API_DATA.GOLD);

  const handleToggle = (selected: 'GOLD' | 'SILVER') => {
    setMetal(selected);
    setData(API_DATA[selected]);
  };

  const isPositiveChange = data.change >= 0;

  const handleBuy = () => {
    // Parse the live price string (e.g. '7,420.50') to a number
    const rawPrice = typeof data.price === 'string'
      ? parseFloat(data.price.replace(/,/g, ''))
      : data.price;
    const ratePerGram = isNaN(rawPrice) ? undefined : rawPrice;

    onNavigate?.(`BuyMetal_${metal}`, {
      metalType: metal,
      amount: 1000, // default amount
      ratePerGram,
      source: 'market',
    });
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconBtn} onPress={onBack}>
            <ArrowLeft color={COLORS.white} size={24} />
          </TouchableOpacity>
          
          <View style={styles.togglePill}>
            <TouchableOpacity 
              style={[styles.toggleBtn, metal === 'GOLD' && styles.toggleActiveGold]}
              onPress={() => handleToggle('GOLD')}
            >
              <Text style={[styles.toggleText, metal === 'GOLD' && styles.toggleTextActive]}>Gold</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.toggleBtn, metal === 'SILVER' && styles.toggleActiveSilver]}
              onPress={() => handleToggle('SILVER')}
            >
              <Text style={[styles.toggleText, metal === 'SILVER' && styles.toggleTextActive]}>Silver</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.iconBtn}>
            <Search color={COLORS.white} size={22} />
          </TouchableOpacity>
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Current {metal} Price</Text>
            <Text style={styles.priceValue}>₹{data.price}</Text>
            <View style={styles.changeRow}>
              <View style={[styles.badge, isPositiveChange ? styles.badgeGreen : styles.badgeRed]}>
                {isPositiveChange ? (
                  <ArrowUpRight color={COLORS.green} size={14} strokeWidth={3} />
                ) : (
                  <ArrowDownRight color={COLORS.red} size={14} strokeWidth={3} />
                )}
                <Text style={[styles.badgeText, { color: isPositiveChange ? COLORS.green : COLORS.red }]}>
                  {Math.abs(data.change)}%
                </Text>
              </View>
              <Text style={styles.changeValueText}>
                {isPositiveChange ? '+' : '-'}₹{Math.abs(data.changeValue)} (1{activeFilter})
              </Text>
            </View>
          </View>

          <View style={styles.graphContainer}>
            <SmoothGraph data={data.chart} color={data.color} />
          </View>

          <View style={styles.timeFilters}>
            {TIME_FILTERS.map(filter => {
              const isActive = activeFilter === filter;
              return (
                <TouchableOpacity 
                  key={filter} 
                  onPress={() => setActiveFilter(filter)}
                  style={[styles.timeBtn, isActive && styles.timeBtnActive]}
                >
                  <Text style={[styles.timeBtnText, isActive && styles.timeBtnTextActive]}>{filter}</Text>
                </TouchableOpacity>
              )
            })}
          </View>

          <View style={styles.positionCard}>
            <Text style={styles.sectionTitle}>My Position</Text>
            <View style={styles.posRow}>
              <View style={styles.posCol}>
                <Text style={styles.posLabel}>Invested Value</Text>
                <Text style={styles.posValue}>₹{data.position.invested}</Text>
              </View>
              <View style={[styles.posCol, { alignItems: 'flex-end' }]}>
                <Text style={styles.posLabel}>Current Returns</Text>
                <Text style={[
                  styles.posValue, 
                  { color: data.position.returnPercent >= 0 ? COLORS.green : COLORS.red }
                ]}>
                  {data.position.returnPercent >= 0 ? '+' : ''}₹{Math.abs(Number(data.position.returns.replace(/,/g, ''))).toLocaleString()} ({data.position.returnPercent}%)
                </Text>
              </View>
            </View>
            <View style={styles.posDivider} />
            <View style={styles.posRow}>
              <View style={styles.posCol}>
                <Text style={styles.posLabel}>Quantity</Text>
                <Text style={styles.posValueSmall}>{data.position.qty} gm</Text>
              </View>
              <View style={[styles.posCol, { alignItems: 'flex-end' }]}>
                <Text style={styles.posLabel}>Avg Buy Price</Text>
                <Text style={styles.posValueSmall}>₹{data.position.avgBuy}/gm</Text>
              </View>
            </View>
          </View>

          <View style={styles.activitySection}>
            <View style={styles.activityHeader}>
              <Text style={styles.sectionTitle}>Recent Invest Activity</Text>
              <TouchableOpacity>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>

            {data.activity.map((item, idx) => {
              const isBuy = item.type === 'BUY';
              return (
                <View key={item.id}>
                  <View style={styles.activityItem}>
                    <View style={[styles.activityIconWrap, isBuy ? styles.iconWrapGreen : styles.iconWrapRed]}>
                      {isBuy ? (
                        <ArrowDownRight color={COLORS.green} size={20} strokeWidth={2.5} />
                      ) : (
                        <ArrowUpRight color={COLORS.red} size={20} strokeWidth={2.5} />
                      )}
                    </View>
                    <View style={styles.activityBody}>
                      <Text style={styles.activityTitle}>{item.title}</Text>
                      <Text style={styles.activityDate}>{item.date}</Text>
                    </View>
                    <View style={styles.activityRight}>
                      <Text style={[styles.activityAmount, { color: isBuy ? COLORS.green : COLORS.textPrimary }]}>
                        {isBuy ? '+' : '-'}₹{item.amount}
                      </Text>
                      <Text style={item.status === 'Success' ? styles.activityStatusSuccess : styles.activityStatusPending}>
                        {item.status}
                      </Text>
                    </View>
                  </View>
                  {idx < data.activity.length - 1 && <View style={styles.activityDivider} />}
                </View>
              )
            })}
          </View>
        </ScrollView>
      </SafeAreaView>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.btnSell}>
          <Text style={styles.btnSellText}>SELL</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnBuy} onPress={handleBuy} activeOpacity={0.85}>
          <Text style={styles.btnBuyText}>BUY {metal}</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  safeArea: { flex: 1 },
  scrollContent: { paddingBottom: 150 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  iconBtn: { padding: 8, borderRadius: 8, backgroundColor: COLORS.bgCardLight },
  togglePill: { flexDirection: 'row', backgroundColor: COLORS.bgCardLight, borderRadius: 100, padding: 4, width: 170 },
  toggleBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 100 },
  toggleActiveGold: { backgroundColor: COLORS.gold },
  toggleActiveSilver: { backgroundColor: COLORS.silver },
  toggleText: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  toggleTextActive: { color: COLORS.bg, fontWeight: '700' },
  priceContainer: { alignItems: 'center', marginTop: 24 },
  priceLabel: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500', letterSpacing: 0.5 },
  priceValue: { fontSize: 42, fontWeight: '800', color: COLORS.white, marginTop: 6, letterSpacing: -1 },
  changeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, gap: 2 },
  badgeGreen: { backgroundColor: COLORS.greenBg },
  badgeRed: { backgroundColor: COLORS.redBg },
  badgeText: { fontSize: 13, fontWeight: '700' },
  changeValueText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  graphContainer: { marginTop: 24, minHeight: 220 },
  timeFilters: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 16 },
  timeBtn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  timeBtnActive: { backgroundColor: COLORS.bgCardLight },
  timeBtnText: { fontSize: 13, color: COLORS.textMuted, fontWeight: '600' },
  timeBtnTextActive: { color: COLORS.white, fontWeight: '700' },
  positionCard: { marginHorizontal: 16, marginTop: 24, backgroundColor: COLORS.bgCard, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.border },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.white, marginBottom: 16 },
  posRow: { flexDirection: 'row', justifyContent: 'space-between' },
  posCol: { flex: 1 },
  posLabel: { fontSize: 12, color: COLORS.textMuted, marginBottom: 6, fontWeight: '500' },
  posValue: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  posValueSmall: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  posDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },
  activitySection: { marginHorizontal: 16, marginTop: 24, paddingBottom: 20 },
  activityHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 },
  viewAllText: { fontSize: 13, color: COLORS.gold, fontWeight: '600' },
  activityItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  activityIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconWrapGreen: { backgroundColor: COLORS.greenBg },
  iconWrapRed: { backgroundColor: COLORS.redBg },
  activityBody: { flex: 1, marginLeft: 14 },
  activityTitle: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 4 },
  activityDate: { fontSize: 12, color: COLORS.textMuted },
  activityRight: { alignItems: 'flex-end' },
  activityAmount: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  activityStatusSuccess: { fontSize: 11, fontWeight: '600', color: COLORS.green },
  activityStatusPending: { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary },
  activityDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },
  actionButtons: { position: 'absolute', bottom: 110, left: 16, right: 16, flexDirection: 'row', gap: 16 },
  btnSell: { flex: 1, paddingVertical: 16, borderRadius: 100, borderWidth: 1.5, borderColor: COLORS.gold, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.bg },
  btnSellText: { fontSize: 14, fontWeight: '700', color: COLORS.goldText, letterSpacing: 1 },
  btnBuy: { flex: 1, paddingVertical: 16, borderRadius: 100, backgroundColor: COLORS.gold, alignItems: 'center', justifyContent: 'center', shadowColor: COLORS.gold, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  btnBuyText: { fontSize: 14, fontWeight: '800', color: COLORS.bg, letterSpacing: 1 },
});
