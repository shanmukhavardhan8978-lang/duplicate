import React, { useState } from 'react';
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
import { Camera, Sun, Info } from 'lucide-react-native';
import { KycHeader } from '../../components/kyc/KycHeader';
import { saveSelfieVerification } from '../../services/kycService';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  goldLight: '#FEF9C3',
  border: '#EAECF0',
};

interface Props {
  onBack?: () => void;
  onNavigate?: (screen: string) => void;
}

export default function SelfieCaptureScreen({ onBack, onNavigate }: Props) {
  const [loading, setLoading] = useState(false);

  const handleCapture = async () => {
    try {
      setLoading(true);
      await saveSelfieVerification({ captured: true });
      // For manual flow, next step is Bank verification
      onNavigate?.('BankVerification');
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KycHeader step={5} totalSteps={6} onBack={onBack} title="Selfie Verification" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Biometric Identity</Text>
        <Text style={styles.subtitle}>
          We need a clear photo to match with your official records.
        </Text>

        <View style={styles.cameraPlaceholder}>
          <View style={styles.faceOutline} />
          <View style={styles.cameraOverlay}>
            <Text style={styles.cameraOverlayText}>Center your face here</Text>
          </View>
        </View>

        <View style={styles.instructions}>
          <View style={styles.instrRow}>
            <View style={styles.instrIcon}>
              <Sun size={20} color={C.goldDark} />
            </View>
            <View style={styles.instrTextWrap}>
              <Text style={styles.instrTitle}>Good Lighting</Text>
              <Text style={styles.instrSub}>Ensure your face is well lit and clearly visible</Text>
            </View>
          </View>
          
          <View style={styles.instrRow}>
            <View style={styles.instrIcon}>
              <Info size={20} color={C.goldDark} />
            </View>
            <View style={styles.instrTextWrap}>
              <Text style={styles.instrTitle}>No Accessories</Text>
              <Text style={styles.instrSub}>Please remove caps, sunglasses or masks</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.goldBtn} 
          activeOpacity={0.85}
          disabled={loading}
          onPress={handleCapture}
        >
          {loading ? (
            <ActivityIndicator color={C.primary} />
          ) : (
            <>
              <Camera size={20} color={C.primary} style={{ marginRight: 8 }} />
              <Text style={styles.goldBtnText}>Capture Selfie</Text>
            </>
          )}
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

  cameraPlaceholder: {
    width: '100%',
    aspectRatio: 3/4,
    backgroundColor: '#E2E8F0',
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    position: 'relative',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
  },
  faceOutline: {
    width: 180,
    height: 240,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#94A3B8',
    borderStyle: 'dashed',
  },
  cameraOverlay: {
    position: 'absolute',
    bottom: 24,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cameraOverlayText: {
    color: C.white,
    fontSize: 13,
    fontWeight: '600',
  },

  instructions: {
    gap: 16,
  },
  instrRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.white,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
  },
  instrIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  instrTextWrap: { flex: 1 },
  instrTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: C.primary,
    marginBottom: 2,
  },
  instrSub: {
    fontSize: 13,
    color: C.secondary,
    lineHeight: 18,
  },

  footer: {
    paddingHorizontal: 20,
    paddingBottom: 34,
    paddingTop: 16,
    backgroundColor: C.bg,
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
