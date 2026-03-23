import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {
  ArrowLeft,
  Bell,
  Pencil,
  Wallet,
  Eye,
  PlusCircle,
  Send,
  Lock,
  CreditCard,
  Grip,
  Gift,
  ChevronRight,
  LogOut,
} from 'lucide-react-native';

const COLORS = {
  background: '#F8F9FA',
  white: '#FFFFFF',
  textPrimary: '#1D232E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  yellow: '#EAB308',
  yellowLight: '#FEF9C3',
  yellowDark: '#CA8A04',
  red: '#EF4444',
  borderLight: '#F3F4F6',
  surfaceCard: '#F3F4F6',
  iconBgShape: '#FEF9C3',
};

const Header = ({ onBack }: { onBack: () => void }) => (
  <View style={styles.header}>
    <TouchableOpacity onPress={onBack} style={styles.headerIconBtn} activeOpacity={0.7}>
      <ArrowLeft size={24} color="#64748B" strokeWidth={2} />
    </TouchableOpacity>
    <Text style={styles.headerTitle}>Profile</Text>
    <TouchableOpacity style={styles.headerIconBtn} activeOpacity={0.7}>
      <Bell size={22} color={COLORS.yellow} strokeWidth={2.5} />
    </TouchableOpacity>
  </View>
);

const AvatarSection = () => (
  <View style={styles.avatarSection}>
    <View style={styles.avatarContainer}>
      <View style={styles.avatarBg}>
        <UserPlaceholder />
      </View>
      <TouchableOpacity style={styles.editBadge} activeOpacity={0.8}>
        <Pencil size={12} color={COLORS.white} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
    <Text style={styles.nameText}>Jelil Ajao</Text>
    <Text style={styles.usernameText}>@jelilajao</Text>
    <View style={styles.memberChip}>
      <Text style={styles.memberChipText}>Member since Oct 2023</Text>
    </View>
  </View>
);

const UserPlaceholder = () => (
  <View style={{ flex: 1, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden', borderRadius: 60 }}>
    <View style={{ width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#CBD5E1', marginBottom: 4 }} />
    <View style={{ width: 70, height: 40, borderTopLeftRadius: 35, borderTopRightRadius: 35, backgroundColor: '#CBD5E1' }} />
  </View>
);

const BalanceCard = () => (
  <View style={styles.balanceCard}>
    <View style={styles.balanceHeader}>
      <View>
        <Text style={styles.balanceLabel}>SAVINGS ACCOUNT BALANCE</Text>
        <View style={styles.balanceValueRow}>
          <Text style={styles.balanceValue}>₦2,450,000.00</Text>
          <TouchableOpacity style={{ marginLeft: 6 }}>
            <Eye size={20} color="#94A3B8" strokeWidth={2} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.walletIconBox}>
        <Wallet size={40} color="#E2E8F0" strokeWidth={1.5} />
      </View>
    </View>

    <View style={styles.balanceActions}>
      <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8}>
        <PlusCircle size={18} color={COLORS.textPrimary} strokeWidth={2} />
        <Text style={styles.btnPrimaryText}>Add Money</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btnSecondary} activeOpacity={0.8}>
        <Send size={18} color={COLORS.textPrimary} strokeWidth={2} />
        <Text style={styles.btnSecondaryText}>Transfer</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const PreferenceItem = ({ icon: Icon, title, subtitle }: { icon: any, title: string, subtitle: string }) => (
  <TouchableOpacity style={styles.prefItem} activeOpacity={0.7}>
    <View style={styles.prefIconContainer}>
      <Icon size={20} color={COLORS.yellowDark} strokeWidth={2} />
    </View>
    <View style={styles.prefTextContainer}>
      <Text style={styles.prefTitle}>{title}</Text>
      <Text style={styles.prefSubtitle}>{subtitle}</Text>
    </View>
    <ChevronRight size={20} color="#CBD5E1" strokeWidth={2} />
  </TouchableOpacity>
);

const SecurityPreferencesSection = () => (
  <View style={styles.preferencesSection}>
    <Text style={styles.sectionLabel}>SECURITY & PREFERENCES</Text>
    
    <PreferenceItem 
      icon={Lock} 
      title="Password" 
      subtitle="Change login credentials" 
    />
    <PreferenceItem 
      icon={CreditCard} 
      title="Saved Cards" 
      subtitle="Manage your payment methods" 
    />
    <PreferenceItem 
      icon={Grip} 
      title="Transfer PIN" 
      subtitle="Security pin for transactions" 
    />
    <PreferenceItem 
      icon={Gift} 
      title="Refer & Earn" 
      subtitle="Invite friends and get rewards" 
    />
  </View>
);

export default function ProfileScreen({ onBack }: { onBack: () => void }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      <Header onBack={onBack} />
      
      <View style={styles.divider} />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <AvatarSection />
        
        <BalanceCard />
        
        <SecurityPreferencesSection />
        
        <TouchableOpacity style={styles.signOutBtn} activeOpacity={0.7}>
          <LogOut size={22} color={COLORS.red} strokeWidth={2} style={{ marginRight: 8, transform: [{ scaleX: -1 }] }} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  divider: {
    height: 1,
    backgroundColor: '#EAEEF2',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.background,
  },
  headerIconBtn: {
    padding: 8,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: '#F1F5F9',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  
  // Avatar
  avatarSection: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 24,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarBg: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: COLORS.white,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.background,
  },
  nameText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  usernameText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 12,
  },
  memberChip: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#FEF9C3',
    borderWidth: 1,
    borderColor: '#FEF08A',
  },
  memberChipText: {
    color: '#A16207',
    fontSize: 12,
    fontWeight: '600',
  },
  
  // Balance Card
  balanceCard: {
    marginHorizontal: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 2,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  balanceLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  balanceValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceValue: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
  },
  walletIconBox: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  balanceActions: {
    flexDirection: 'row',
    gap: 12,
  },
  btnPrimary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FBBF24',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  btnPrimaryText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  btnSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  btnSecondaryText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  
  // Preferences
  preferencesSection: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 16,
  },
  prefItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  prefIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FEFAF0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  prefTextContainer: {
    flex: 1,
  },
  prefTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  prefSubtitle: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '400',
  },
  
  // Sign Out
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  signOutText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.red,
  },
});
