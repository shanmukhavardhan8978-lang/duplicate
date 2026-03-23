import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Home, TrendingUp, Trophy, History, Wallet } from 'lucide-react-native';

const GOLD = '#D4AF37';

const THEMES = {
  dark: {
    bg: '#12121A',
    border: '#1F1F29',
    activeText: GOLD,
    inactiveText: '#6B7280',
    centerBtnBorder: '#000000',
    centerBtnIcon: '#111827',
    shadowOpacity: 0.25,
  },
  light: {
    bg: '#FAFAF9',
    border: '#EBEBEB',
    activeText: GOLD,
    inactiveText: '#94A3B8',
    centerBtnBorder: '#FAFAF9',
    centerBtnIcon: '#111827',
    shadowOpacity: 0.05,
  },
};

interface BottomNavProps {
  activeTab: string;
  onTabPress: (tab: string) => void;
  theme?: 'light' | 'dark';
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabPress, theme = 'dark' }) => {
  const currentTheme = THEMES[theme];

  return (
    <View style={styles.container}>
      <View style={[
        styles.bottomNav,
        {
          backgroundColor: currentTheme.bg,
          borderTopColor: currentTheme.border,
          shadowOpacity: currentTheme.shadowOpacity,
        },
      ]}>
        <NavTab icon={Home} label="Home" isActive={activeTab === 'Home'} onPress={() => onTabPress('Home')} themeColors={currentTheme} />
        <NavTab icon={TrendingUp} label="Market" isActive={activeTab === 'Invest'} onPress={() => onTabPress('Invest')} themeColors={currentTheme} />
        
        {/* CENTER ACTION BUTTON */}
        <View style={styles.fabContainer}>
          <TouchableOpacity style={[styles.fabButton, { borderColor: currentTheme.centerBtnBorder }]} activeOpacity={0.8}>
            <Wallet color={currentTheme.centerBtnIcon} size={28} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        <NavTab icon={Trophy} label="Rewards" isActive={activeTab === 'Rewards'} onPress={() => onTabPress('Rewards')} themeColors={currentTheme} />
        <NavTab icon={History} label="History" isActive={activeTab === 'History'} onPress={() => onTabPress('History')} themeColors={currentTheme} />
      </View>
    </View>
  );
};

const NavTab = ({ icon: Icon, label, isActive, onPress, themeColors }: any) => {
  const color = isActive ? themeColors.activeText : themeColors.inactiveText;
  return (
    <TouchableOpacity 
      style={styles.navTab} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconWrapper}>
        <Icon 
          color={color} 
          size={24} 
          strokeWidth={isActive ? 2.5 : 2} 
        />
      </View>
      <Text style={[styles.navText, { color, fontWeight: isActive ? '800' : '600' }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'transparent',
  },
  bottomNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    height: Platform.OS === 'ios' ? 90 : 70,
    paddingBottom: Platform.OS === 'ios' ? 24 : 0,
    borderTopWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 10,
  },
  navTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    height: '100%',
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
  },
  navText: {
    fontSize: 11,
    letterSpacing: 0.3,
  },
  fabContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: '100%',
  },
  fabButton: {
    top: -24,
    width: 64,
    height: 64,
    backgroundColor: GOLD,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default BottomNav;
