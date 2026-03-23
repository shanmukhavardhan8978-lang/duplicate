import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Switch,
  Image,
} from 'react-native';
import { ArrowLeft, ShieldCheck, ChevronDown, MapPin } from 'lucide-react-native';
import { createAddress } from '../../services/deliveryService';

const COLORS = {
  background: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#EAB308',
  goldLight: '#FEF9C3',
  border: '#F3F4F6',
  inputBg: '#F9FAFB',
  white: '#FFFFFF',
};

export default function DeliveryAddressScreen({ onBack, onNavigate }: { onBack?: () => void, onNavigate?: (screen: string, params?: any) => void }) {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    addressLine: '',
    city: '',
    pincode: '',
    state: 'Choose State',
  });
  const [saveAddress, setSaveAddress] = useState(true);

  const handleContinue = async () => {
    let address: any = { ...formData, isDefault: saveAddress, id: 'local_' + Date.now() };
    try {
      const saved = await createAddress('user_123', { ...formData, isDefault: saveAddress });
      address = saved;
    } catch (err) {
      // Firestore save failed (e.g. demo mode) — continue with local address data
      console.warn('[DeliveryAddress] Could not save address remotely, using local data:', err);
    }
    onNavigate?.('ConfirmDelivery', { address });
  };

  const InputField = ({ label, placeholder, value, onChangeText, keyboardType = 'default', style = {} }: any) => (
    <View style={[styles.inputGroup, style]}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SILVRA</Text>
        <Text style={styles.stepIndicator}>STEP 2 OF 3</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* SECURE BADGE */}
        <View style={styles.badgeContainer}>
          <View style={styles.secureBadge}>
            <ShieldCheck size={16} color="#854D0E" />
            <Text style={styles.secureBadgeText}>SECURE DELIVERY</Text>
          </View>
        </View>

        <View style={styles.titleArea}>
          <Text style={styles.pageTitle}>Delivery Address</Text>
          <Text style={styles.pageSubtitle}>Where should your vault assets be securely dispatched?</Text>
        </View>

        {/* FORM */}
        <InputField 
          label="FULL NAME" 
          placeholder="Enter your full legal name" 
          value={formData.fullName}
          onChangeText={(text: string) => setFormData({...formData, fullName: text})}
        />

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>MOBILE NUMBER</Text>
          <View style={styles.phoneRow}>
            <View style={styles.countryCode}>
              <Text style={styles.countryCodeText}>+91</Text>
            </View>
            <TextInput
              style={[styles.input, { flex: 1, marginLeft: 12 }]}
              placeholder="98765 43210"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="phone-pad"
              value={formData.mobile}
              onChangeText={(text: string) => setFormData({...formData, mobile: text})}
            />
          </View>
        </View>

        <InputField 
          label="ADDRESS LINE" 
          placeholder="House / Flat No., Building, Street" 
          value={formData.addressLine}
          onChangeText={(text: string) => setFormData({...formData, addressLine: text})}
        />

        <View style={styles.row}>
          <InputField 
            label="CITY" 
            placeholder="Your City" 
            style={{ flex: 1, marginRight: 12 }}
            value={formData.city}
            onChangeText={(text: string) => setFormData({...formData, city: text})}
          />
          <InputField 
            label="PINCODE" 
            placeholder="6-digit PIN" 
            style={{ flex: 1 }}
            keyboardType="number-pad"
            value={formData.pincode}
            onChangeText={(text: string) => setFormData({...formData, pincode: text})}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>SELECT STATE</Text>
          <TouchableOpacity style={styles.dropdown}>
            <Text style={styles.dropdownText}>{formData.state}</Text>
            <ChevronDown size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* LOCATION PREVIEW */}
        <View style={styles.locationSection}>
          <Text style={styles.inputLabel}>LOCATION PREVIEW</Text>
          <View style={styles.mapContainer}>
            {/* Mock map UI */}
            <View style={styles.mockMap}>
              <View style={styles.mapPin}>
                <MapPin size={24} color={COLORS.gold} fill={COLORS.gold} />
                <View style={styles.pinShadow} />
              </View>
              <View style={styles.gpsBadge}>
                <Text style={styles.gpsBadgeText}>PRECISE GPS LOCK</Text>
              </View>
            </View>
          </View>
        </View>

        {/* SAVE TOGGLE */}
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Save address for future deliveries</Text>
          <Switch
            value={saveAddress}
            onValueChange={setSaveAddress}
            trackColor={{ false: '#E5E7EB', true: COLORS.gold }}
            thumbColor={COLORS.white}
          />
        </View>

        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueBtnText}>SAVE & CONTINUE</Text>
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
    flex: 1,
    textAlign: 'center',
    marginLeft: 32, // Offset for back button to center title
  },
  stepIndicator: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 0.5,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  badgeContainer: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF9C3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  secureBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#854D0E',
    letterSpacing: 0.5,
  },
  titleArea: {
    alignItems: 'center',
    marginBottom: 32,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  pageSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    height: 58,
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  phoneRow: {
    flexDirection: 'row',
  },
  countryCode: {
    backgroundColor: COLORS.inputBg,
    height: 58,
    width: 65,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  countryCodeText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  row: {
    flexDirection: 'row',
  },
  dropdown: {
    backgroundColor: COLORS.inputBg,
    height: 58,
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  dropdownText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  locationSection: {
    marginTop: 8,
    marginBottom: 24,
  },
  mapContainer: {
    height: 180,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
    marginTop: 4,
  },
  mockMap: {
    flex: 1,
    backgroundColor: '#E5E7EB', // Light grey placeholder
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPin: {
    alignItems: 'center',
  },
  pinShadow: {
    width: 12,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.1)',
    marginTop: -2,
  },
  gpsBadge: {
    position: 'absolute',
    bottom: 20,
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  gpsBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 16,
    marginBottom: 32,
  },
  toggleLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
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
