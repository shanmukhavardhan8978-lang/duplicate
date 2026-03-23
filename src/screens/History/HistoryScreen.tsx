import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput, StatusBar, Platform } from 'react-native';
import { ArrowLeft, SlidersHorizontal, Search, TrendingUp } from 'lucide-react-native';
import TransactionItem from '../../components/history/TransactionItem';

const TABS = ['All', 'Gold', 'Silver', 'Withdraw'];

const MOCK_DATA = [
  { id: '1', date: 'TODAY', type: 'gold', title: 'Gold', time: '14:20 PM', amountStr: '-$999.00', isPositive: false, status: 'Debited' },
  { id: '2', date: 'TODAY', type: 'withdraw', title: 'Withdraw', time: '09:00 • Income', amountStr: '+$4,500.00', isPositive: true, status: 'Credited' },
  { id: '3', date: 'TODAY', type: 'gold', title: 'Gold', time: '08:15 PM', amountStr: '-$6.50', isPositive: false, status: 'Debited' },
  { id: '4', date: 'YESTERDAY', type: 'silver', title: 'Silver', time: '22:45 PM', amountStr: '-$24.80', isPositive: false, status: 'Silver' },
  { id: '5', date: 'YESTERDAY', type: 'withdraw', title: 'Withdrawed', time: '', amountStr: '+$4,500.00', isPositive: true, status: 'Credited' },
];

export default function HistoryScreen({ onBack }: { onBack?: () => void }) {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  const filteredData = MOCK_DATA.filter(item => {
    if (activeTab !== 'All' && item.type.toLowerCase() !== activeTab.toLowerCase()) return false;
    if (search && !item.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const groupedData = filteredData.reduce((acc, curr) => {
    if (!acc[curr.date]) acc[curr.date] = [];
    acc[curr.date].push(curr);
    return acc;
  }, {} as Record<string, typeof MOCK_DATA>);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={onBack}>
          <ArrowLeft color="#111827" size={22} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction History</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <SlidersHorizontal color="#D4AF37" size={20} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          <Search color="#9CA3AF" size={20} style={styles.searchIcon} strokeWidth={2.5} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search transactions"
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* TABS */}
        <View style={styles.tabsContainer}>
          {TABS.map(tab => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity 
                key={tab} 
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{tab}</Text>
              </TouchableOpacity>
            )
          })}
        </View>

        {/* TRANSACTIONS */}
        <View style={styles.listContainer}>
          {Object.entries(groupedData).map(([date, items]) => (
            <View key={date}>
              <Text style={styles.sectionHeader}>{date}</Text>
              {items.map(item => (
                <TransactionItem 
                  key={item.id}
                  type={item.type as any}
                  title={item.title}
                  time={item.time}
                  amountStr={item.amountStr}
                  isPositive={item.isPositive}
                  status={item.status}
                />
              ))}
            </View>
          ))}
          {Object.keys(groupedData).length === 0 && (
             <Text style={styles.emptyText}>No transactions found.</Text>
          )}
        </View>

        {/* MONTHLY SUMMARY CARD */}
        <View style={styles.summaryCard}>
           <View style={styles.summaryLeft}>
             <Text style={styles.summaryTitle}>MONTHLY SUMMARY</Text>
             <Text style={styles.summaryAmount}>$12,450.00</Text>
             <Text style={styles.summarySubtitle}>Total Expenses Oct 2023</Text>
           </View>
           <View style={styles.summaryRight}>
             <TrendingUp color="#FEFCE8" size={42} strokeWidth={2} opacity={0.6} />
           </View>
        </View>

        {/* Padding for bottom nav */}
        <View style={{ height: Platform.OS === 'ios' ? 140 : 120 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  iconBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 22,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  filterBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 22,
  },
  scrollContent: {
    paddingTop: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    marginHorizontal: 16,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    marginBottom: 24,
  },
  tab: {
    marginRight: 28,
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#D4AF37',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
  },
  tabTextActive: {
    color: '#D4AF37',
    fontWeight: '800',
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '800',
    color: '#6B7280',
    letterSpacing: 1,
    marginBottom: 16,
    marginTop: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 30,
    fontSize: 15,
  },
  summaryCard: {
    marginHorizontal: 16,
    backgroundColor: '#D1A30A',
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  summaryLeft: {
    flex: 1,
  },
  summaryTitle: {
    color: '#FEFCE8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 10,
  },
  summaryAmount: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  summarySubtitle: {
    color: '#FEFCE8',
    fontSize: 13,
    opacity: 0.9,
    fontWeight: '500',
  },
  summaryRight: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  }
});
