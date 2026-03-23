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
import { CheckCircle2, ChevronRight, Share } from 'lucide-react-native';
import { formatCurrency, formatWeight } from '../../services/tradeCalculatorService';

const COLORS = {
  background: '#F9FAFB',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#FACC15',
  silverBtn: '#1F2937',
  green: '#10B981',
  border: '#E5E7EB',
};

interface PaymentSuccessScreenProps {
  route?: {
    params?: {
      metalType?: 'GOLD' | 'SILVER';
      amount?: number;
      grams?: number;
      totalPayable?: number;
      deliveryType?: 'vault' | 'delivery';
      orderId?: string;
    }
  };
  onNavigate?: (screen: string, params?: any) => void;
}

export default function PaymentSuccessScreen({ route, onNavigate }: PaymentSuccessScreenProps) {
  const payload = route?.params || {};
  const { 
    metalType = 'GOLD', 
    amount = 0, 
    grams = 0, 
    totalPayable = 0, 
    deliveryType = 'vault',
    orderId = 'ORD-UNKNOWN' 
  } = payload;

  const isGold = metalType === 'GOLD';
  const themeAccent = isGold ? COLORS.gold : COLORS.silverBtn;
  const btnTextColor = isGold ? COLORS.textPrimary : COLORS.white;

  const handleDone = () => {
    onNavigate?.('Home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* HEADER AREA */}
        <View style={styles.heroSection}>
          <View style={styles.iconContainer}>
            <CheckCircle2 size={56} color={COLORS.green} strokeWidth={2.5} />
          </View>
          <Text style={styles.title}>Purchase Confirmed!</Text>
          <Text style={styles.subtitle}>Your {isGold ? 'gold' : 'silver'} order has been processed successfully.</Text>
        </View>

        {/* RECEIPT CARD */}
        <View style={styles.card}>
          <View style={styles.receiptHeader}>
            <Text style={styles.orderIdLabel}>Order ID</Text>
            <Text style={styles.orderIdValue}>{orderId}</Text>
          </View>
          
          <View style={styles.dashedDivider} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Asset Purchased</Text>
            <Text style={styles.detailValueBold}>{isGold ? '24K Pure Gold' : '999 Pure Silver'}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Weight Acquired</Text>
            <Text style={styles.detailValueBold}>{formatWeight(grams)}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Storage Mode</Text>
            <Text style={styles.detailValue}>{deliveryType === 'vault' ? 'Secured Vault' : 'Home Delivery'}</Text>
          </View>

          <View style={styles.dashedDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Amount Paid</Text>
            <Text style={styles.totalValue}>{formatCurrency(totalPayable)}</Text>
          </View>
        </View>

        {/* SHARE RECEIPT */}
        <TouchableOpacity style={styles.shareRow} activeOpacity={0.7}>
          <View style={styles.shareIconArea}>
            <Share size={20} color={COLORS.textSecondary} />
          </View>
          <Text style={styles.shareText}>Download or Share Receipt</Text>
          <ChevronRight size={20} color={COLORS.textMuted} />
        </TouchableOpacity>

      </ScrollView>

      {/* FIXED BOTTOM CTAs */}
      <View style={styles.fixedBottom}>
        <TouchableOpacity 
          style={[styles.primaryBtn, { backgroundColor: themeAccent }]} 
          activeOpacity={0.8}
          onPress={handleDone}
        >
          <Text style={[styles.primaryBtnText, { color: btnTextColor }]}>View Portfolio</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryBtn} 
          activeOpacity={0.8}
          onPress={handleDone}
        >
          <Text style={styles.secondaryBtnText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 160 },
  
  heroSection: { alignItems: 'center', marginBottom: 40 },
  iconContainer: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center', marginBottom: 24, shadowColor: COLORS.green, shadowOpacity: 0.1, shadowRadius: 15, elevation: 4 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 8, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', paddingHorizontal: 20, lineHeight: 22 },

  card: { backgroundColor: COLORS.white, borderRadius: 24, padding: 24, marginBottom: 24, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  receiptHeader: { alignItems: 'center', marginBottom: 6 },
  orderIdLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600', textTransform: 'uppercase', marginBottom: 4, letterSpacing: 1 },
  orderIdValue: { fontSize: 15, color: COLORS.textPrimary, fontWeight: '700' },
  
  dashedDivider: { height: 1, width: '100%', borderColor: COLORS.border, borderWidth: 1, borderStyle: 'dashed', borderRadius: 1, marginVertical: 20 },
  
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  detailLabel: { fontSize: 14, color: COLORS.textSecondary, fontWeight: '500' },
  detailValue: { fontSize: 14, color: COLORS.textPrimary, fontWeight: '500' },
  detailValueBold: { fontSize: 14, color: COLORS.textPrimary, fontWeight: '700' },
  
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 15, color: COLORS.textSecondary, fontWeight: '600' },
  totalValue: { fontSize: 22, color: COLORS.textPrimary, fontWeight: '800' },

  shareRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 16, padding: 16, borderCurve: 'continuous' },
  shareIconArea: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  shareText: { flex: 1, fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },

  fixedBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.white, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32, borderTopWidth: 1, borderTopColor: COLORS.border },
  primaryBtn: { height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  primaryBtnText: { fontSize: 16, fontWeight: '700' },
  secondaryBtn: { height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border },
  secondaryBtnText: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
});
