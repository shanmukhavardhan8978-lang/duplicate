import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Plan = 'daily' | 'weekly' | 'monthly';

interface PlanSwitcherProps {
  activePlan: Plan;
  metalType?: 'GOLD' | 'SILVER';
  onPlanChange: (plan: Plan) => void;
}

const PLANS: { key: Plan; label: string }[] = [
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
];

const COLORS = {
  gold: '#FACC15',
  silverBtn: '#1F2937',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  white: '#FFFFFF',
  bg: '#F3F4F6',
};

export default function PlanSwitcher({ activePlan, metalType = 'GOLD', onPlanChange }: PlanSwitcherProps) {
  const isGold = metalType === 'GOLD';
  const accent = isGold ? COLORS.gold : COLORS.silverBtn;
  const activeTextColor = isGold ? COLORS.textPrimary : COLORS.white;

  return (
    <View style={styles.wrapper}>
      <View style={styles.pill}>
        {PLANS.map(({ key, label }) => {
          const isActive = activePlan === key;
          return (
            <TouchableOpacity
              key={key}
              style={[
                styles.option,
                isActive && { backgroundColor: accent },
              ]}
              onPress={() => !isActive && onPlanChange(key)}
              activeOpacity={isActive ? 1 : 0.7}
            >
              <Text
                style={[
                  styles.optionText,
                  isActive
                    ? { color: activeTextColor, fontWeight: '700' }
                    : { color: COLORS.textSecondary },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginBottom: 28,
    marginTop: 4,
  },
  pill: {
    flexDirection: 'row',
    backgroundColor: COLORS.bg,
    borderRadius: 30,
    padding: 4,
    width: '100%',
  },
  option: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 26,
  },
  optionText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
