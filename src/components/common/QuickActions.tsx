import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Coins, CircleDollarSign, Calculator, Truck } from 'lucide-react-native';

const QUICK_ACTIONS = [
  { id: 1, label: 'Buy Gold', icon: 'gold', isActive: true },
  { id: 2, label: 'Buy Silver', icon: 'silver', isActive: false },
  { id: 3, label: 'Calculator', icon: 'calc', isActive: false },
  { id: 4, label: 'Delivery', icon: 'truck', isActive: true },
];

const COLORS = {
  gold: '#D4AF37',
  goldLight: '#FFFBEB',
  iconGrey: '#4B5563',
  bgGrey: '#F3F4F6',
  textDark: '#111827',
  textMuted: '#6B7280',
};

export default function QuickActions({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  const renderIcon = (action: any) => {
    const color = action.isActive ? COLORS.gold : COLORS.iconGrey;
    const size = 26;
    const strokeWidth = 2.0;
    
    switch(action.icon) {
      case 'gold': return <Coins color={color} size={size} strokeWidth={strokeWidth} />;
      case 'silver': return <CircleDollarSign color={color} size={size} strokeWidth={strokeWidth} />;
      case 'calc': return <Calculator color={color} size={size} strokeWidth={strokeWidth} />;
      case 'truck': return <Truck color={color} size={size} strokeWidth={strokeWidth} />;
    }
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>QUICK ACTIONS</Text>
      <View style={styles.actionsRow}>
        {QUICK_ACTIONS.map((action) => (
          <TouchableOpacity 
            key={action.id} 
            style={styles.actionItem} 
            activeOpacity={0.7} 
            onPress={() => {
              if (action.id === 1 && onNavigate) {
                onNavigate('BuyMetal_GOLD');
              } else if (action.id === 2 && onNavigate) {
                onNavigate('BuyMetal_SILVER');
              } else if (action.id === 3 && onNavigate) {
                onNavigate('WealthCalculator');
              } else if (action.id === 4 && onNavigate) {
                onNavigate('DeliveryOptions');
              }
            }}
          >
            <View style={[
              styles.actionIconCircle, 
              action.isActive ? styles.circleActive : styles.circleInactive
            ]}>
              {renderIcon(action)}
            </View>
            <Text style={[
              styles.actionLabel,
              { color: action.isActive ? COLORS.textDark : COLORS.textMuted }
            ]}>
              {action.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9CA3AF',
    letterSpacing: 1,
    marginBottom: 20,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  actionItem: {
    alignItems: 'center',
    width: 72,
  },
  actionIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  circleActive: {
    backgroundColor: COLORS.goldLight,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#FDE047',
  },
  circleInactive: {
    backgroundColor: COLORS.bgGrey,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: -0.2,
  },
});
