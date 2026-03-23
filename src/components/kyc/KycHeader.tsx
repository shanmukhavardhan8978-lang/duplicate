import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';

const C = {
  bg: '#F5F6FA',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  border: '#EAECF0',
};

interface Props {
  step?: number;
  totalSteps?: number;
  onBack?: () => void;
  title?: string;
  showProgress?: boolean;
}

export function KycHeader({ step, totalSteps, onBack, title, showProgress = true }: Props) {
  const progress = totalSteps && step ? (step / totalSteps) * 100 : 0;

  return (
    <View style={styles.container}>
      {showProgress && (
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
        </View>
      )}
      
      <View style={styles.navRow}>
        {onBack ? (
          <TouchableOpacity style={styles.btn} onPress={onBack} activeOpacity={0.7}>
            <ArrowLeft size={20} color={C.secondary} strokeWidth={2} />
          </TouchableOpacity>
        ) : <View style={styles.btnPlaceholder} />}

        {title ? (
          <Text style={styles.title}>{title}</Text>
        ) : step && totalSteps ? (
          <Text style={styles.stepText}>Step {step} of {totalSteps}</Text>
        ) : null}

        <View style={styles.btnPlaceholder} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  progressBarBg: {
    height: 3,
    backgroundColor: '#F1F3F5',
    width: '100%',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: C.gold,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  btn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPlaceholder: { width: 38 },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: C.primary,
  },
  stepText: {
    fontSize: 13,
    fontWeight: '700',
    color: C.secondary,
    letterSpacing: 0.5,
  },
});
