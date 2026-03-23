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
  User,
  Mail,
  Pencil,
  Info,
  Star,
} from 'lucide-react-native';
import { updateUserProfile } from '../../services/userService';

// ─── Design Tokens ────────────────────────────────────────────────────────────
const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  muted: '#9CA3AF',
  gold: '#D4AF37',
  goldLight: '#FEF9C3',
  goldDark: '#B8960C',
  border: '#EAECF0',
  inputBg: '#F8F9FB',
  infoBg: '#F0F9FF',
  infoBorder: '#BAE6FD',
  infoText: '#0369A1',
};

// ─── Shared Input ─────────────────────────────────────────────────────────────
interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  icon: React.ReactNode;
  keyboardType?: any;
  autoCapitalize?: any;
}

const InputField = ({ label, value, onChangeText, placeholder, icon, keyboardType, autoCapitalize }: InputFieldProps) => (
  <View style={styles.fieldGroup}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <View style={styles.inputRow}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? ''}
        placeholderTextColor={C.muted}
        style={styles.input}
        keyboardType={keyboardType ?? 'default'}
        autoCapitalize={autoCapitalize ?? 'words'}
        autoCorrect={false}
      />
      <View style={styles.inputIcon}>{icon}</View>
    </View>
  </View>
);

// ─── Gold Member Chip ─────────────────────────────────────────────────────────
const GoldMemberChip = () => (
  <View style={styles.chipRow}>
    <Star size={12} color={C.goldDark} fill={C.goldDark} strokeWidth={0} />
    <Text style={styles.chipText}>Gold Member</Text>
  </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────
interface Props {
  onBack?: () => void;
}

export default function UpdateProfileScreen({ onBack }: Props) {
  const [name, setName] = useState('Jelil Ajao');
  const [email, setEmail] = useState('jelil@silvara.com');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Name Required', 'Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    try {
      setLoading(true);
      await updateUserProfile({ fullName: name.trim(), email: email.trim() });
      Alert.alert('Profile Updated', 'Your profile has been updated successfully.', [
        { text: 'OK', onPress: onBack },
      ]);
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Could not save changes. Please try again.');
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
        <Text style={styles.headerTitle}>Account</Text>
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
          <Text style={styles.titleHeading}>Update Profile</Text>
          <Text style={styles.titleSub}>
            Refine your digital identity within the Silvara vault.{'\n'}
            Your details are secured with institutional-grade encryption.
          </Text>
        </View>

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitials}>JA</Text>
            </View>
            <View style={styles.editBadge}>
              <Pencil size={10} color={C.white} strokeWidth={2.5} />
            </View>
          </View>

          <View style={styles.accountInfo}>
            <Text style={styles.accountLevelLabel}>ACCOUNT LEVEL</Text>
            <GoldMemberChip />
          </View>
        </View>

        {/* Form card */}
        <View style={styles.formCard}>
          <InputField
            label="Full Name"
            value={name}
            onChangeText={setName}
            placeholder="Your full name"
            icon={<User size={18} color={C.muted} strokeWidth={2} />}
          />
          <View style={styles.fieldSep} />
          <InputField
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            icon={<Mail size={18} color={C.muted} strokeWidth={2} />}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Info box */}
        <View style={styles.infoBox}>
          <Info size={14} color={C.infoText} strokeWidth={2} style={{ marginTop: 1 }} />
          <Text style={styles.infoText}>
            To update your legal address or bank details, please contact our institutional support concierge.
          </Text>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={styles.goldBtn}
          onPress={handleSave}
          activeOpacity={0.85}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color={C.primary} />
            : <Text style={styles.goldBtnText}>Save Changes</Text>
          }
        </TouchableOpacity>

        {/* Discard */}
        <TouchableOpacity onPress={onBack} style={styles.discardRow}>
          <Text style={styles.discardText}>Discard changes and go back</Text>
        </TouchableOpacity>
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

  titleBlock: { marginBottom: 20 },
  titleHeading: {
    fontSize: 26,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.4,
    marginBottom: 10,
  },
  titleSub: {
    fontSize: 14,
    color: C.secondary,
    lineHeight: 21,
    fontWeight: '400',
  },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.white,
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 16,
    gap: 18,
  },
  avatarWrap: { position: 'relative' },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: C.goldLight,
    borderWidth: 2.5,
    borderColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 20,
    fontWeight: '800',
    color: C.goldDark,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: C.white,
  },
  accountInfo: { flex: 1 },
  accountLevelLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: C.muted,
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: C.goldLight,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EDE0A0',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
    color: C.goldDark,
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
  fieldGroup: {},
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
  inputIcon: { marginLeft: 8 },
  fieldSep: { height: 16 },

  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: C.infoBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.infoBorder,
    padding: 14,
    marginBottom: 20,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: C.infoText,
    lineHeight: 19,
    fontWeight: '500',
  },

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
    marginBottom: 16,
  },
  goldBtnText: { fontSize: 16, fontWeight: '700', color: C.primary },

  discardRow: { alignItems: 'center', paddingVertical: 4 },
  discardText: { fontSize: 13, color: C.muted, fontWeight: '500' },
});
