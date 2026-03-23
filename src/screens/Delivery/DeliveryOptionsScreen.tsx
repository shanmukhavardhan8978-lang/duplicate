import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { ArrowLeft, User, Building2, Truck, ChevronRight, Calculator, Clock, CreditCard } from 'lucide-react-native';
import { getDeliveryOptions, getSavedAddresses, DeliveryOption } from '../../services/deliveryService';
import { Address } from '../../types/firebase';

const COLORS = {
  background: '#FFFFFF',
  cardBg: '#F9FAFB',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#EAB308',
  goldLight: '#FEF9C3',
  border: '#E5E7EB',
  white: '#FFFFFF',
  green: '#10B981',
};

export default function DeliveryOptionsScreen({ onBack, onNavigate }: { onBack?: () => void, onNavigate?: (screen: string, params?: any) => void }) {
  const options = getDeliveryOptions();
  const [selectedOptionId, setSelectedOptionId] = useState(options[0].id);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const res = await getSavedAddresses('user_123'); // Mock userId
        setAddresses(res);
        if (res.length > 0) setSelectedAddress(res[0]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAddresses();
  }, []);

  const selectedOption = options.find((o: DeliveryOption) => o.id === selectedOptionId) || options[0];

  const handleContinue = () => {
    if (selectedOptionId === 'doorstep') {
      onNavigate?.('DeliveryAddress', { selectedOption, selectedAddress });
    } else {
      // For vault, technically goes to confirm or success, but design implies "Deliver to my address" flow
      onNavigate?.('ConfirmDelivery', { selectedOption, selectedAddress });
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
        <TouchableOpacity style={styles.profileBtn}>
          <View style={styles.profileImgPlaceholder} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.titleArea}>
          <Text style={styles.eyebrow}>CHECKOUT</Text>
          <Text style={styles.pageTitle}>Delivery Options</Text>
        </View>

        {/* OPTIONS */}
        <View style={styles.optionsContainer}>
          {options.map((option: DeliveryOption) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <TouchableOpacity
                key={option.id}
                style={[styles.optionCard, isSelected && styles.optionCardSelected]}
                onPress={() => setSelectedOptionId(option.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.optionIconBox, isSelected && styles.optionIconBoxSelected]}>
                  {option.id === 'vault' ? (
                    <Building2 size={24} color={isSelected ? COLORS.gold : COLORS.textSecondary} />
                  ) : (
                    <Truck size={24} color={isSelected ? COLORS.gold : COLORS.textSecondary} />
                  )}
                </View>
                <View style={styles.optionInfo}>
                  <Text style={styles.optionTitle}>{option.title}</Text>
                  <Text style={styles.optionDesc}>{option.description}</Text>
                  <Text style={[styles.optionFee, isSelected && styles.optionFeeSelected]}>
                    {option.fee === 0 ? 'ZERO FEE' : `₹${option.fee.toFixed(2)} FEE`}
                  </Text>
                </View>
                {isSelected && (
                  <View style={styles.selectedCheck}>
                    <View style={styles.checkInner} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* DELIVERY ADDRESS */}
        <View style={styles.addressSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>DELIVERY ADDRESS</Text>
            <TouchableOpacity onPress={() => onNavigate?.('DeliveryAddress')}>
              <Text style={styles.addAddressBtn}>ADD NEW ADDRESS</Text>
            </TouchableOpacity>
          </View>
          
          {loading ? (
            <View style={styles.addressCard}>
              <Text style={styles.addressText}>Loading addresses...</Text>
            </View>
          ) : selectedAddress ? (
            <TouchableOpacity 
              style={styles.addressCard} 
              onPress={() => onNavigate?.('DeliveryAddress')}
              activeOpacity={0.7}
            >
              <View style={styles.addressIconBox}>
                <Building2 size={20} color={COLORS.textSecondary} />
              </View>
              <View style={styles.addressInfo}>
                <View style={styles.addressHeaderRow}>
                  <Text style={styles.addressLabel}>{selectedAddress.label}</Text>
                  {selectedAddress.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultText}>DEFAULT</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.addressText} numberOfLines={3}>
                  {selectedAddress.addressLine}, {selectedAddress.city}, {selectedAddress.pincode}, {selectedAddress.state}
                </Text>
              </View>
              <ChevronRight size={20} color={COLORS.textMuted} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              style={styles.addressCard} 
              onPress={() => onNavigate?.('DeliveryAddress')}
              activeOpacity={0.7}
            >
              <Text style={styles.addressText}>No address found. Add one to continue.</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* SUMMARY STRIP */}
        <View style={styles.summaryStrip}>
          <View style={styles.summaryItem}>
            <View style={styles.summaryLabelRow}>
              <Clock size={16} color={COLORS.textMuted} />
              <Text style={styles.summaryLabel}>Estimated Arrival</Text>
            </View>
            <Text style={styles.summaryValue}>3-5 Business Days</Text>
          </View>
          <View style={styles.summaryItem}>
            <View style={styles.summaryLabelRow}>
              <CreditCard size={16} color={COLORS.textMuted} />
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
            </View>
            <Text style={styles.summaryValue}>₹{selectedOption.fee.toFixed(2)}</Text>
          </View>
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueBtnText}>CONTINUE</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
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
  titleArea: {
    marginTop: 24,
    marginBottom: 24,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
  },
  optionsContainer: {
    gap: 16,
    marginBottom: 32,
  },
  optionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  optionCardSelected: {
    borderColor: COLORS.gold,
    backgroundColor: COLORS.white,
  },
  optionIconBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionIconBoxSelected: {
    backgroundColor: COLORS.goldLight,
  },
  optionInfo: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  optionDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 8,
    lineHeight: 18,
  },
  optionFee: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 0.5,
  },
  optionFeeSelected: {
    color: '#B45309',
  },
  selectedCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 16,
    right: 16,
  },
  checkInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.gold,
  },
  addressSection: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 1,
  },
  addAddressBtn: {
    fontSize: 12,
    fontWeight: '800',
    color: '#B45309',
    letterSpacing: 0.5,
  },
  addressCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  addressIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  addressInfo: {
    flex: 1,
  },
  addressHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  addressLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginRight: 8,
  },
  defaultBadge: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  defaultText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  addressText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  summaryStrip: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 32,
    gap: 16,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 15,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  continueBtn: {
    backgroundColor: COLORS.gold,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  continueBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 1,
  },
});
