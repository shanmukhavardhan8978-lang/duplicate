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
import { Shield, FileText, Building, ArrowRight } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  muted: '#9CA3AF',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  goldLight: '#FEF9C3',
  border: '#EAECF0',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
}

export default function KycEntryScreen({ onBack, onNavigate }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={1} totalSteps={6} onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.eyebrowChip}>
          <Text style={styles.eyebrowText}>IDENTITY VERIFICATION</Text>
        </View>

        <Text style={styles.title}>Complete KYC to start investing</Text>
        <Text style={styles.subtitle}>Takes ~3 minutes. No paperwork required.</Text>

        <View style={styles.features}>
          <View style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <FileText size={18} color={C.goldDark} strokeWidth={2.5} />
            </View>
            <Text style={styles.featureText}>PAN verified with official records</Text>
          </View>
          <View style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <Building size={18} color={C.goldDark} strokeWidth={2.5} />
            </View>
            <Text style={styles.featureText}>Bank verified via secure systems</Text>
          </View>
          <View style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <Shield size={18} color={C.goldDark} strokeWidth={2.5} />
            </View>
            <Text style={styles.featureText}>Aadhaar via DigiLocker or OTP</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.trustNote}>
          <Shield size={14} color={C.muted} strokeWidth={2} />
          <Text style={styles.trustText}>Bank-grade 256-bit AES encryption</Text>
        </View>
        <TouchableOpacity 
          style={styles.goldBtn} 
          activeOpacity={0.85}
          onPress={() => onNavigate?.('KycMethod')}
        >
          <Text style={styles.goldBtnText}>Start KYC</Text>
          <ArrowRight size={18} color={C.primary} strokeWidth={2.5} style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 24, paddingBottom: 60 },
  
  eyebrowChip: {
    alignSelf: 'flex-start',
    backgroundColor: C.goldLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 16,
    marginTop: 10,
  },
  eyebrowText: {
    fontSize: 10,
    fontWeight: '800',
    color: C.goldDark,
    letterSpacing: 1.2,
  },
  
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: C.secondary,
    lineHeight: 22,
    marginBottom: 32,
  },

  features: { gap: 16 },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.white,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: C.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  featureText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.primary,
    flex: 1,
  },

  footer: {
    paddingHorizontal: 20,
    paddingBottom: 34,
    paddingTop: 16,
    backgroundColor: C.bg,
  },
  trustNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 16,
  },
  trustText: {
    fontSize: 12,
    color: C.muted,
    fontWeight: '500',
  },
  goldBtn: {
    flexDirection: 'row',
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
  },
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
});
