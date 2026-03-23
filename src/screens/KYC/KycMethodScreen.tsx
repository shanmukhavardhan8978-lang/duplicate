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
import { Smartphone, Zap, FileSearch } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';
import { KycMethod } from '../../types/kyc';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  goldLight: '#FEF9C3',
  green: '#10B981',
  greenLight: '#D1FAE5',
  border: '#EAECF0',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
}

export default function KycMethodScreen({ onBack, onNavigate }: Props) {
  
  const handleSelectDigiLocker = () => {
    onNavigate?.('DigiLockerConsent');
  };

  const handleSelectManual = () => {
    onNavigate?.('MobileVerification');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={2} totalSteps={6} onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Verify your identity instantly</Text>
        <Text style={styles.subtitle}>
          Securely fetch your official documents using DigiLocker. This is the fastest and recommended way.
        </Text>

        <TouchableOpacity 
          style={[styles.methodCard, styles.methodCardActive]} 
          activeOpacity={0.8}
          onPress={handleSelectDigiLocker}
        >
          <View style={styles.cardHeader}>
            <View style={styles.iconBoxGold}>
              <Zap size={20} color={C.goldDark} strokeWidth={2.5} />
            </View>
            <View style={styles.recommendedChip}>
              <Text style={styles.recommendedText}>RECOMMENDED</Text>
            </View>
          </View>
          <Text style={styles.methodTitle}>DigiLocker (Fastest)</Text>
          <Text style={styles.methodSubtitle}>
            Takes &lt; 1 minute. Direct sync with government records.
          </Text>
        </TouchableOpacity>

        <View style={styles.dividerBox}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity 
          style={styles.methodCard} 
          activeOpacity={0.7}
          onPress={handleSelectManual}
        >
          <View style={styles.cardHeader}>
            <View style={styles.iconBoxGrey}>
              <Smartphone size={20} color={C.secondary} strokeWidth={2} />
            </View>
          </View>
          <Text style={styles.methodTitle}>Aadhaar OTP / Manual Entry</Text>
          <Text style={styles.methodSubtitle}>
            Verify via mobile OTP or manually enter your details step-by-step.
          </Text>
        </TouchableOpacity>

      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.goldBtn} activeOpacity={0.85} onPress={handleSelectDigiLocker}>
          <Text style={styles.goldBtnText}>Continue with DigiLocker</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryBtn} onPress={handleSelectManual}>
          <Text style={styles.secondaryBtnText}>Verify manually instead</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 24, paddingBottom: 40 },
  
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.4,
    marginBottom: 8,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 15,
    color: C.secondary,
    lineHeight: 22,
    marginBottom: 32,
  },

  methodCard: {
    backgroundColor: C.white,
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  methodCardActive: {
    borderColor: C.gold,
    backgroundColor: '#FFFEFA',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconBoxGold: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: C.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxGrey: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F1F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recommendedChip: {
    backgroundColor: C.greenLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  recommendedText: {
    fontSize: 10,
    fontWeight: '800',
    color: C.green,
    letterSpacing: 0.8,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
    marginBottom: 6,
  },
  methodSubtitle: {
    fontSize: 13,
    color: C.secondary,
    lineHeight: 18,
  },

  dividerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: C.border,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 12,
    fontWeight: '700',
    color: '#CBD5E1',
  },

  footer: {
    paddingHorizontal: 20,
    paddingBottom: 34,
    paddingTop: 16,
    backgroundColor: C.bg,
  },
  goldBtn: {
    backgroundColor: C.gold,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: C.gold,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    marginBottom: 16,
  },
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
  secondaryBtn: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.secondary,
  },
});
