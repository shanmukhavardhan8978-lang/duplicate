import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {
  ArrowLeft,
  Bell,
  Pencil,
  Wallet,
  Eye,
  EyeOff,
  ArrowDownLeft,
  ArrowUpRight,
  Lock,
  CreditCard,
  Gift,
  BadgeCheck,
  ChevronRight,
  LogOut,
  AlertTriangle,
  FileCheck,
  Shield,
  User,
} from 'lucide-react-native';
import { logoutUser } from '../../services/authService';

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
  red: '#EF4444',
  redLight: '#FEF2F2',
  green: '#10B981',
  greenLight: '#D1FAE5',
  border: '#EAECF0',
  cardBg: '#FFFFFF',
  iconBgGold: '#FEF9C3',
  iconBgBlue: '#EFF6FF',
  iconBgPurple: '#F5F3FF',
  iconBgGreen: '#F0FDF4',
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const PROFILE = {
  fullName: 'Jelil Ajao',
  username: '@jelilajao',
  memberSince: 'Oct 2023',
  balance: '₹2,45,000.00',
  kycStatus: 'VERIFIED' as 'VERIFIED' | 'PENDING',
  initials: 'JA',
};

// ─── Avatar ───────────────────────────────────────────────────────────────────
const AvatarSection = () => (
  <View style={styles.avatarSection}>
    <View style={styles.avatarOuter}>
      <View style={styles.avatarInner}>
        <Text style={styles.avatarInitials}>{PROFILE.initials}</Text>
      </View>
      <View style={styles.editBadge}>
        <Pencil size={11} color={C.white} strokeWidth={2.5} />
      </View>
    </View>

    <Text style={styles.fullName}>{PROFILE.fullName}</Text>
    <Text style={styles.username}>{PROFILE.username}</Text>

    <View style={styles.memberBadge}>
      <View style={styles.memberDot} />
      <Text style={styles.memberText}>Member since {PROFILE.memberSince}</Text>
    </View>
  </View>
);

// ─── Balance Card ─────────────────────────────────────────────────────────────
const BalanceCard = () => {
  const [visible, setVisible] = useState(true);
  return (
    <View style={styles.balanceCard}>
      {/* Faded wallet icon in top-right */}
      <View style={styles.balanceWalletIcon}>
        <Wallet size={64} color={C.gold} strokeWidth={1} opacity={0.08} />
      </View>

      <Text style={styles.balanceLabel}>SAVINGS ACCOUNT BALANCE</Text>

      <View style={styles.balanceRow}>
        <Text style={styles.balanceAmount}>
          {visible ? PROFILE.balance : '₹ ••••••'}
        </Text>
        <TouchableOpacity onPress={() => setVisible(v => !v)} style={{ marginLeft: 10 }}>
          {visible
            ? <Eye size={20} color={C.secondary} strokeWidth={2} />
            : <EyeOff size={20} color={C.secondary} strokeWidth={2} />
          }
        </TouchableOpacity>
      </View>

      <View style={styles.balanceActions}>
        <TouchableOpacity style={styles.addMoneyBtn} activeOpacity={0.85}>
          <ArrowDownLeft size={16} color={C.primary} strokeWidth={2.5} />
          <Text style={styles.addMoneyText}>Add Money</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.transferBtn} activeOpacity={0.85}>
          <ArrowUpRight size={16} color={C.primary} strokeWidth={2.5} />
          <Text style={styles.transferText}>Transfer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── Preference Item ──────────────────────────────────────────────────────────
interface PreferenceItemProps {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
  onPress?: () => void;
  rightSlot?: React.ReactNode;
}

const PreferenceItem = ({ icon, iconBg, title, subtitle, onPress, rightSlot }: PreferenceItemProps) => (
  <TouchableOpacity style={styles.prefRow} onPress={onPress} activeOpacity={0.75}>
    <View style={[styles.prefIconBox, { backgroundColor: iconBg }]}>
      {icon}
    </View>
    <View style={styles.prefTextBox}>
      <Text style={styles.prefTitle}>{title}</Text>
      <Text style={styles.prefSubtitle}>{subtitle}</Text>
    </View>
    <View style={styles.prefRight}>
      {rightSlot ?? <ChevronRight size={18} color={C.muted} strokeWidth={2} />}
    </View>
  </TouchableOpacity>
);

const VerifiedChip = () => (
  <View style={styles.verifiedChip}>
    <BadgeCheck size={12} color={C.green} strokeWidth={2.5} />
    <Text style={styles.verifiedText}>VERIFIED</Text>
  </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────
interface ProfileScreenProps {
  onBack?: () => void;
  onNavigate?: (screen: string, params?: any) => void;
}

export default function ProfileScreen({ onBack, onNavigate }: ProfileScreenProps) {
  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await logoutUser();
              onNavigate?.('Login');
            } catch (e) {
              Alert.alert('Error', 'Could not sign out. Please try again.');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerBtn} activeOpacity={0.7}>
          <ArrowLeft size={20} color={C.secondary} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
          <Bell size={20} color={C.gold} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
      <View style={styles.headerDivider} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Avatar & Info ── */}
        <TouchableOpacity activeOpacity={0.85} onPress={() => onNavigate?.('UpdateProfile')}>
          <AvatarSection />
        </TouchableOpacity>

        {/* ── Balance Card ── */}
        <BalanceCard />

        {/* ── Security & Preferences ── */}
        <Text style={styles.sectionLabel}>SECURITY &amp; PREFERENCES</Text>

        <View style={styles.prefCard}>
          <PreferenceItem
            icon={<Lock size={18} color="#3B82F6" strokeWidth={2} />}
            iconBg={C.iconBgBlue}
            title="Password"
            subtitle="Change login credentials"
            onPress={() => onNavigate?.('ChangePassword')}
          />
          <View style={styles.prefDivider} />
          <PreferenceItem
            icon={<CreditCard size={18} color="#8B5CF6" strokeWidth={2} />}
            iconBg={C.iconBgPurple}
            title="Bank Details"
            subtitle="Manage your payment methods"
            onPress={() => onNavigate?.('BankDetails')}
          />
          <View style={styles.prefDivider} />
          <PreferenceItem
            icon={<Gift size={18} color={C.goldDark} strokeWidth={2} />}
            iconBg={C.iconBgGold}
            title="Refer &amp; Earn"
            subtitle="Invite friends and get rewards"
          />
          <View style={styles.prefDivider} />
          <PreferenceItem
            icon={<FileCheck size={18} color="#10B981" strokeWidth={2} />}
            iconBg={C.iconBgGreen}
            title="KYC Status"
            subtitle="Complete your verification"
            rightSlot={
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <VerifiedChip />
                <ChevronRight size={18} color={C.muted} strokeWidth={2} />
              </View>
            }
            onPress={() => onNavigate?.('KycEntry')}
          />
        </View>

        {/* ── Trust Note ── */}
        <View style={styles.trustRow}>
          <Shield size={13} color={C.muted} strokeWidth={2} />
          <Text style={styles.trustText}>Your data is secured and encrypted</Text>
        </View>

        {/* ── Sign Out ── */}
        <TouchableOpacity style={styles.signOutRow} onPress={handleSignOut} activeOpacity={0.8}>
          <LogOut size={18} color={C.red} strokeWidth={2} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  // Header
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
    letterSpacing: 0.2,
  },
  headerDivider: {
    height: 1,
    backgroundColor: C.border,
  },
  scrollContent: { paddingBottom: 100 },

  // Avatar
  avatarSection: {
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 20,
  },
  avatarOuter: {
    position: 'relative',
    marginBottom: 14,
  },
  avatarInner: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: C.goldLight,
    borderWidth: 3,
    borderColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 30,
    fontWeight: '800',
    color: C.goldDark,
    letterSpacing: 1,
  },
  editBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: C.white,
    shadowColor: C.gold,
    shadowOpacity: 0.35,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  fullName: {
    fontSize: 22,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  username: {
    fontSize: 14,
    color: C.secondary,
    fontWeight: '500',
    marginBottom: 12,
  },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: C.white,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  memberDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: C.gold,
  },
  memberText: {
    fontSize: 12,
    color: C.secondary,
    fontWeight: '600',
  },

  // Balance Card
  balanceCard: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: C.cardBg,
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  balanceWalletIcon: {
    position: 'absolute',
    right: -8,
    top: -8,
  },
  balanceLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: C.muted,
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.5,
  },
  balanceActions: {
    flexDirection: 'row',
    gap: 12,
  },
  addMoneyBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: C.gold,
    borderRadius: 24,
    paddingVertical: 12,
    shadowColor: C.gold,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  addMoneyText: {
    fontSize: 14,
    fontWeight: '700',
    color: C.primary,
  },
  transferBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#F1F3F5',
    borderRadius: 24,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: C.border,
  },
  transferText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.primary,
  },

  // Section Label
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: C.muted,
    letterSpacing: 1.4,
    marginHorizontal: 20,
    marginBottom: 12,
  },

  // Preferences
  prefCard: {
    marginHorizontal: 16,
    backgroundColor: C.cardBg,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    marginBottom: 20,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  prefIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  prefTextBox: { flex: 1 },
  prefTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: C.primary,
    marginBottom: 2,
  },
  prefSubtitle: {
    fontSize: 12,
    color: C.secondary,
    fontWeight: '400',
  },
  prefRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prefDivider: {
    height: 1,
    backgroundColor: C.border,
    marginLeft: 70,
  },

  // Verified Chip
  verifiedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: C.greenLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '800',
    color: C.green,
    letterSpacing: 0.6,
  },

  // Trust Note
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 20,
  },
  trustText: {
    fontSize: 12,
    color: C.muted,
    fontWeight: '500',
  },

  // Sign Out
  signOutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: C.redLight,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  signOutText: {
    fontSize: 15,
    fontWeight: '700',
    color: C.red,
  },
});
