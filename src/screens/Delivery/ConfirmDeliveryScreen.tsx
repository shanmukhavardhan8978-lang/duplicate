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
import { ArrowLeft, ShieldCheck, MapPin, Clock, Truck, ChevronRight } from 'lucide-react-native';
import { createDeliveryOrder, calculateDeliveryFees } from '../../services/deliveryService';
import { DeliveryStatus } from '../../types/firebase';

const COLORS = {
  background: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#EAB308',
  goldLight: '#FEF9C3',
  border: '#F3F4F6',
  white: '#FFFFFF',
  green: '#10B981',
  greenLight: '#ECFDF5',
};

export default function ConfirmDeliveryScreen({ onBack, onNavigate, route }: { onBack?: () => void, onNavigate?: (screen: string, params?: any) => void, route?: any }) {
  // Use route params if available, otherwise fallback to defaults
  const address = route?.params?.address || {
    fullName: 'Arjun Vardhan',
    mobile: '98765 43210',
    addressLine: 'Penthouse 42, Sky Tower, 7th Main Rd',
    city: 'Indiranagar, Bengaluru',
    pincode: '560038',
    state: 'KA',
  };

  const asset = {
    name: '24K Gold Coin',
    weight: '1 gm',
    purity: '999.9 Purity',
    price: 6240.00,
  };

  const { deliveryFee, insuranceFee, grandTotal } = calculateDeliveryFees(asset.price, 'doorstep');

  const handlePlaceOrder = async () => {
    try {
      const order = await createDeliveryOrder('user_123', {
        assetName: asset.name,
        assetWeight: asset.weight,
        assetPurity: asset.purity,
        assetPrice: asset.price,
        deliveryFee,
        insuranceFee,
        grandTotal,
        address,
        status: DeliveryStatus.CREATED,
        estimatedArrival: 'Thursday, Oct 24',
        trackingId: 'SLV' + Math.floor(Math.random() * 10000000),
        courier: 'Sequel Logistics',
      });
      onNavigate?.('DeliverySuccess', { orderId: order.id });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SILVRA</Text>
        <View style={styles.profileBtn}>
          <View style={styles.profileImgPlaceholder} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.pageTitle}>Confirm Delivery</Text>

        {/* ORDER SUMMARY CARD */}
        <View style={styles.summaryCard}>
          <View style={styles.assetRow}>
            <View style={styles.assetIconBox}>
              <View style={styles.goldCircle}>
                <View style={styles.goldInner} />
              </View>
            </View>
            <View style={styles.assetInfo}>
              <Text style={styles.assetEyebrow}>AUTHENTIC ASSET</Text>
              <Text style={styles.assetName}>{asset.name}</Text>
              <Text style={styles.assetDetails}>{asset.weight} • {asset.purity}</Text>
            </View>
            <Text style={styles.assetPrice}>₹{asset.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Standard Delivery</Text>
            <Text style={styles.feeValue}>₹{deliveryFee.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</Text>
          </View>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Vault Insurance</Text>
            <Text style={styles.feeValueFree}>FREE</Text>
          </View>

          <View style={styles.grandTotalRow}>
            <Text style={styles.totalLabel}>Grand Total</Text>
            <Text style={styles.totalValue}>₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</Text>
          </View>
        </View>

        {/* ESTIMATED ARRIVAL */}
        <View style={styles.infoCard}>
          <View style={styles.infoIconBox}>
            <Truck size={20} color={COLORS.gold} />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>ESTIMATED ARRIVAL</Text>
            <Text style={styles.infoText}>Thursday, Oct 24</Text>
          </View>
        </View>

        {/* SHIPPING ADDRESS */}
        <View style={styles.addressCard}>
          <View style={styles.addressHeader}>
            <View style={styles.addressTitleRow}>
              <MapPin size={18} color={COLORS.gold} />
              <Text style={styles.addressSectionLabel}>SHIPPING ADDRESS</Text>
            </View>
            <TouchableOpacity onPress={() => onNavigate?.('DeliveryAddress')}>
              <Text style={styles.changeBtn}>CHANGE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.addressBody}>
            <Text style={styles.recipientName}>{address.fullName}</Text>
            <Text style={styles.addressFullText}>
              {address.addressLine}, {address.city}, {address.state} {address.pincode}
            </Text>
          </View>
        </View>

        {/* TRUST NOTE */}
        <View style={styles.trustBanner}>
          <ShieldCheck size={18} color={COLORS.green} />
          <Text style={styles.trustText}>Secure and insured delivery by Silvra Logistics</Text>
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.placeOrderBtn} onPress={handlePlaceOrder}>
          <Text style={styles.placeOrderBtnText}>PLACE ORDER</Text>
          <ArrowLeft size={20} color={COLORS.textPrimary} style={{ transform: [{ rotate: '180deg' }] }} />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  headerIconBtn: {
    padding: 8,
    marginLeft: -8,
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
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 24,
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    marginBottom: 20,
  },
  assetRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assetIconBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#F7D060',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  goldCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FDE047',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldInner: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#CA8A04',
  },
  assetInfo: {
    flex: 1,
  },
  assetEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B45309',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  assetName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  assetDetails: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  assetPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 20,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  feeLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  feeValue: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  feeValueFree: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.green,
    letterSpacing: 0.5,
  },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  infoCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  addressCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  addressTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addressSectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 1,
  },
  changeBtn: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B45309',
    letterSpacing: 0.5,
  },
  addressBody: {
    marginLeft: 26,
  },
  recipientName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  addressFullText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  trustBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.greenLight,
    padding: 16,
    borderRadius: 16,
    gap: 12,
    marginBottom: 32,
  },
  trustText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#065F46',
    flex: 1,
  },
  placeOrderBtn: {
    backgroundColor: COLORS.gold,
    height: 58,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: COLORS.gold,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  placeOrderBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 1,
  },
});
