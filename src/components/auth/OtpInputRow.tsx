import React, { useRef } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

const COLORS = { gold: '#EAB308', border: '#E5E7EB', text: '#111827' };

interface OtpInputRowProps {
  value: string[];
  onChange: (val: string[]) => void;
  length?: number;
}

export default function OtpInputRow({ value, onChange, length = 6 }: OtpInputRowProps) {
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    const newVal = [...value];
    newVal[index] = text.slice(-1);
    onChange(newVal);
    if (text && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = ({ nativeEvent }: any, index: number) => {
    if (nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.row}>
      {Array.from({ length }).map((_, i) => (
        <TextInput
          key={i}
          ref={(r) => { inputs.current[i] = r; }}
          style={[styles.box, value[i] ? styles.boxFilled : null]}
          value={value[i] || ''}
          onChangeText={(t) => handleChange(t, i)}
          onKeyPress={(e) => handleKeyPress(e, i)}
          keyboardType="number-pad"
          maxLength={1}
          selectTextOnFocus
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginVertical: 24,
  },
  box: {
    flex: 1,
    height: 58,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 14,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    backgroundColor: '#FFFFFF',
  },
  boxFilled: {
    borderColor: COLORS.gold,
  },
});
