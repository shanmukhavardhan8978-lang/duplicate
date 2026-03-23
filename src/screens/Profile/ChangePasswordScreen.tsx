import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Shield,
} from 'lucide-react-native';
import { updateUserPassword } from '../../services/authService';

// ─── Design Tokens ────────────────────────────────────────────────────────────
const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  muted: '#9CA3AF',
  gold: '#D4AF37',
  goldLight: '#FEF9C3',
  border: '#EAECF0',
  inputBg: '#F8F9FB',
  red: '#EF4444',
  green: '#10B981',
};

// ─── Password Field ───────────────────────────────────────────────────────────
interface PasswordFieldProps {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
}

const PasswordField = ({ label, value, onChangeText, placeholder }: PasswordFieldProps) => {
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder ?? '••••••••'}
          placeholderTextColor={C.muted}
          secureTextEntry={!visible}
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <TouchableOpacity onPress={() => setVisible(v => !v)} style={styles.eyeBtn}>
          {visible
            ? <Eye size={20} color={C.muted} strokeWidth={2} />
            : <EyeOff size={20} color={C.muted} strokeWidth={2} />
          }
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── Gold Button ──────────────────────────────────────────────────────────────
const GoldButton = ({ label, onPress, loading }: { label: string; onPress: () => void; loading?: boolean }) => (
  <TouchableOpacity style={styles.goldBtn} onPress={onPress} activeOpacity={0.85} disabled={loading}>
    {loading
      ? <ActivityIndicator color={C.primary} />
      : <Text style={styles.goldBtnText}>{label}</Text>
    }
  </TouchableOpacity>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────
interface Props {
  onBack?: () => void;
}

export default function ChangePasswordScreen({ onBack }: Props) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    if (!current || !next || !confirm) {
      Alert.alert('Missing Fields', 'Please fill in all password fields.');
      return;
    }
    if (next !== confirm) {
      Alert.alert('Mismatch', 'New password and confirm password do not match.');
      return;
    }
    if (next.length < 8) {
      Alert.alert('Too Short', 'New password must be at least 8 characters.');
      return;
    }
    try {
      setLoading(true);
      await updateUserPassword(current, next);
      Alert.alert('Password Updated', 'Your password has been updated successfully.', [
        { text: 'OK', onPress: onBack },
      ]);
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Could not update password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={onBack} activeOpacity={0.7}>
          <ArrowLeft size={20} color={C.secondary} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change Password</Text>
        <View style={styles.headerBtn} />
      </View>
      <View style={styles.divider} />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Title block */}
        <View style={styles.titleBlock}>
          <Text style={styles.titleHeading}>Secure Your Vault</Text>
          <Text style={styles.titleSub}>
            Ensure your assets remain under the highest level of encryption.
          </Text>
        </View>

        {/* Form card */}
        <View style={styles.formCard}>
          <PasswordField
            label="Current Password"
            value={current}
            onChangeText={setCurrent}
            placeholder="Enter current password"
          />
          <View style={styles.fieldSep} />
          <PasswordField
            label="New Password"
            value={next}
            onChangeText={setNext}
            placeholder="Enter new password"
          />
          <View style={styles.fieldSep} />
          <PasswordField
            label="Confirm Password"
            value={confirm}
            onChangeText={setConfirm}
            placeholder="Confirm new password"
          />

          {/* Forgot password */}
          <TouchableOpacity style={styles.forgotRow}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {/* Security note */}
        <View style={styles.securityNote}>
          <Shield size={13} color={C.muted} strokeWidth={2} />
          <Text style={styles.securityNoteText}>Use a strong password for better security</Text>
        </View>

        {/* CTA */}
        <GoldButton label="Update Password" onPress={handleUpdate} loading={loading} />

        {/* Decorative lock */}
        <View style={styles.lockDecor}>
          <Lock size={80} color={C.gold} strokeWidth={0.8} opacity={0.08} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: C.white,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F3F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: C.primary,
  },
  divider: { height: 1, backgroundColor: C.border },
  scrollContent: { padding: 20, paddingBottom: 60 },

  titleBlock: { marginBottom: 24 },
  titleHeading: {
    fontSize: 26,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.4,
    marginBottom: 8,
  },
  titleSub: {
    fontSize: 14,
    color: C.secondary,
    lineHeight: 21,
    fontWeight: '400',
  },

  formCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 16,
  },
  fieldGroup: { marginBottom: 4 },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: C.secondary,
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 14,
    height: 52,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: C.primary,
    fontWeight: '500',
  },
  eyeBtn: {
    padding: 4,
  },
  fieldSep: { height: 16 },

  forgotRow: { alignSelf: 'flex-end', marginTop: 12 },
  forgotText: { fontSize: 13, color: C.gold, fontWeight: '600' },

  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 20,
  },
  securityNoteText: { fontSize: 12, color: C.muted, fontWeight: '500' },

  goldBtn: {
    backgroundColor: C.gold,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: C.gold,
    shadowOpacity: 0.28,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    marginBottom: 8,
  },
  goldBtnText: { fontSize: 16, fontWeight: '700', color: C.primary },

  lockDecor: {
    alignItems: 'flex-end',
    paddingRight: 8,
    marginTop: 20,
  },
});
