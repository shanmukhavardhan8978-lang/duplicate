import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ShoppingBag, Banknote, Car, Box } from 'lucide-react-native';

interface TransactionItemProps {
  type: 'gold' | 'silver' | 'withdraw';
  title: string;
  time: string;
  amountStr: string;
  isPositive: boolean;
  status: string;
}

export default function TransactionItem({ type, title, time, amountStr, isPositive, status }: TransactionItemProps) {
  
  const getIcon = () => {
    switch(type) {
      case 'gold': return <ShoppingBag color="#D4AF37" size={20} strokeWidth={2.5} />;
      case 'withdraw': return <Banknote color="#10B981" size={20} strokeWidth={2.5} />;
      case 'silver': return <Car color="#9CA3AF" size={20} strokeWidth={2.5} />;
      default: return <Box color="#9CA3AF" size={20} />;
    }
  };

  const getIconBg = () => {
    switch(type) {
      case 'gold': return '#FEFCE8';
      case 'withdraw': return '#ECFDF5';
      case 'silver': return '#F3F4F6';
      default: return '#F3F4F6';
    }
  };

  const getStatusStyle = () => {
    const s = status.toLowerCase();
    if (s === 'debited') {
       return { bg: '#FFFBEB', text: '#D4AF37' };
    } else if (s === 'credited') {
       return { bg: '#ECFDF5', text: '#10B981' };
    } else {
       return { bg: '#F3F4F6', text: '#4B5563' };
    }
  };

  const statusStyle = getStatusStyle();

  return (
    <View style={styles.card}>
       <View style={[styles.iconContainer, { backgroundColor: getIconBg() }]}>
         {getIcon()}
       </View>
       <View style={styles.contentContainer}>
         <Text style={styles.title}>{title}</Text>
         <Text style={styles.time}>{time}</Text>
       </View>
       <View style={styles.rightContainer}>
         <Text style={[styles.amount, { color: isPositive ? '#10B981' : '#111827' }]}>
           {amountStr}
         </Text>
         <View style={[styles.statusChip, { backgroundColor: statusStyle.bg }]}>
           <Text style={[styles.statusText, { color: statusStyle.text }]}>{status}</Text>
         </View>
       </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  time: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  rightContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: -0.2,
  },
  statusChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  }
});
