import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { ArrowLeft, ShieldCheck, CreditCard, Smartphone, Building2, CheckCircle2 } from 'lucide-react-native';
import { formatCurrency, formatWeight } from '../../services/tradeCalculatorService';
import {
  getPaymentMethods,
  PaymentMethod,
  createPaymentIntent,
  confirmPayment,
  createPurchaseOrder,
  PurchasePayload
} from '../../services/paymentService';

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
  highlightBg: '#FEF9C3',
};

interface PaymentScreenProps {
  route?: {
    params?: PurchasePayload;
  };
  onNavigate?: (screen: string, params?: any) => void;
  onBack?: () => void;
}

export default function PaymentScreen({ route, onNavigate, onBack }: PaymentScreenProps) {
  const payload = route?.params;

  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [isMethodsLoading, setIsMethodsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    loadMethods();
  }, []);

  const loadMethods = async () => {
    try {
      const data = await getPaymentMethods();
      setMethods(data);
      if (data.length > 0) setSelectedMethod(data[0].id);
    } catch (e) {
      console.warn(e);
    } finally {
      setIsMethodsLoading(false);
    }
  };

  if (!payload) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
            <ArrowLeft size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Error</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: COLORS.textSecondary }}>Missing purchase data.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const { metalType, amount, grams, gst, totalPayable, deliveryType } = payload;
  const isGold = metalType === 'GOLD';
  const themeAccent = isGold ? COLORS.gold : COLORS.silverBtn;
  const btnTextColor = isGold ? COLORS.textPrimary : COLORS.white;

  const handlePayment = async () => {
    if (!selectedMethod) return;
    setIsProcessing(true);
    try {
      // 1. Create intent
      const intent = await createPaymentIntent({ ...payload, paymentMethodId: selectedMethod });
      
      // 2. Confirm payment
      await confirmPayment(intent.intentId, selectedMethod);
      
      // 3. Create Order
      const order = await createPurchaseOrder({ ...payload, paymentMethodId: selectedMethod }, intent.intentId);
      
      // 4. Success -> Navigate to success screen
      onNavigate?.('PaymentSuccess', {
        ...payload,
        orderId: order.orderId
      });
    } catch (e) {
      console.warn('Payment failed', e);
      // In real app, show error toast or alert
    } finally {
      setIsProcessing(false);
    }
  };

  const renderIcon = (type: string, isActive: boolean) => {
    const color = isActive ? themeAccent : COLORS.textSecondary;
    switch (type) {
      case 'upi': return <Smartphone size={24} color={color} strokeWidth={isActive ? 2.5 : 2} />;
      case 'card': return <CreditCard size={24} color={color} strokeWidth={isActive ? 2.5 : 2} />;
      case 'bank': return <Building2 size={24} color={color} strokeWidth={isActive ? 2.5 : 2} />;
      default: return <CreditCard size={24} color={color} strokeWidth={isActive ? 2.5 : 2} />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* SUMMARY CARD */}
        <View style={styles.card}>
          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.summaryLabel}>PAYING FOR</Text>
              <Text style={styles.summaryValue}>{formatWeight(grams)} {isGold ? '24K Gold' : 'Pure Silver'}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.summaryLabel}>TOTAL AMOUNT</Text>
              <Text style={styles.summaryValue}>{formatCurrency(totalPayable)}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.detailText}>Base: {formatCurrency(amount)}</Text>
            <Text style={styles.detailText}>GST: {formatCurrency(gst)}</Text>
          </View>
          <View style={[styles.pill, { backgroundColor: isGold ? '#FEF3C7' : '#F3F4F6', alignSelf: 'flex-start', marginTop: 12 }]}>
            <Text style={[styles.pillText, { color: isGold ? '#92400E' : '#374151' }]}>
              {deliveryType === 'vault' ? 'Secure Vault Storage' : 'Home Delivery'}
            </Text>
          </View>
        </View>

        {/* PAYMENT METHODS */}
        <Text style={styles.sectionTitle}>SELECT PAYMENT METHOD</Text>
        
        {isMethodsLoading ? (
          <View style={styles.loadingArea}>
            <ActivityIndicator size="small" color={themeAccent} />
          </View>
        ) : (
          <View style={styles.card}>
            {methods.map((method, index) => {
              const isActive = selectedMethod === method.id;
              return (
                <View key={method.id}>
                  {index > 0 && <View style={styles.divider} />}
                  <TouchableOpacity 
                    style={styles.methodRow}
                    onPress={() => setSelectedMethod(method.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.methodIconContainer}>
                      {renderIcon(method.iconType, isActive)}
                    </View>
                    <View style={styles.methodInfo}>
                      <Text style={[styles.methodName, isActive && { color: themeAccent, fontWeight: '700' }]}>{method.name}</Text>
                      {method.description && (
                        <Text style={styles.methodDesc}>{method.description}</Text>
                      )}
                    </View>
                    
                    <View style={styles.radioContainer}>
                      {isActive ? (
                        <CheckCircle2 size={24} color={themeAccent} />
                      ) : (
                        <View style={styles.radioEmpty} />
                      )}
                    </View>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        )}

        <View style={{ height: 20 }} />

        {/* TRUST / SECURITY */}
        <View style={styles.trustBanner}>
          <ShieldCheck size={20} color={COLORS.green} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.trustTitle}>100% Secure Payment</Text>
            <Text style={styles.trustDesc}>Your transaction is encrypted and stored safely.</Text>
          </View>
        </View>

      </ScrollView>

      {/* FIXED BOTTOM CTA */}
      <View style={styles.fixedBottom}>
        <TouchableOpacity 
          style={[
            styles.ctaBtn, 
            { backgroundColor: themeAccent }, 
            (!selectedMethod || isProcessing) && { opacity: 0.7 }
          ]} 
          activeOpacity={0.8}
          onPress={handlePayment}
          disabled={!selectedMethod || isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color={btnTextColor} />
          ) : (
            <Text style={[styles.ctaBtnText, { color: btnTextColor }]}>Pay {formatCurrency(totalPayable)}</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 16,
  },
  headerIconBtn: { padding: 8, borderRadius: 20 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  
  sectionTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary, letterSpacing: 0.5, marginBottom: 10, marginLeft: 4, marginTop: 12 },
  
  card: {
    backgroundColor: COLORS.white, borderRadius: 20, padding: 20, marginBottom: 24,
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 1,
  },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },

  // Summary
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLabel: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary, letterSpacing: 0.5, marginBottom: 4 },
  summaryValue: { fontSize: 18, fontWeight: '800', color: COLORS.textPrimary },
  detailText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  pillText: { fontSize: 11, fontWeight: '700' },

  // Loading
  loadingArea: { paddingVertical: 40, alignItems: 'center', justifyContent: 'center' },

  // Method
  methodRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  methodIconContainer: { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  methodInfo: { flex: 1 },
  methodName: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 2 },
  methodDesc: { fontSize: 12, color: COLORS.textMuted },
  radioContainer: { width: 24, height: 24, justifyContent: 'center', alignItems: 'center', marginLeft: 12 },
  radioEmpty: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: COLORS.border },

  // Trust
  trustBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ECFDF5', borderRadius: 16, padding: 16, marginBottom: 40 },
  trustTitle: { fontSize: 14, fontWeight: '700', color: '#065F46', marginBottom: 2 },
  trustDesc: { fontSize: 12, color: '#047857', lineHeight: 18 },

  // CTA
  fixedBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.white, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32, borderTopWidth: 1, borderTopColor: COLORS.border },
  ctaBtn: { height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  ctaBtnText: { fontSize: 16, fontWeight: '700' },
});
