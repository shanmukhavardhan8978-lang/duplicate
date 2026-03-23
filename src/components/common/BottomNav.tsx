import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Home, Star, Clock, Coins, BarChart3 } from 'lucide-react-native';

const COLORS = {
  bg: '#0B0B0F',
  gold: '#D4AF37',
  white: '#FFFFFF',
  textMuted: '#6B7280',
};

const BottomNav = () => {
  return (
    <View style={styles.bottomNav}>
       <TouchableOpacity style={styles.navTab}>
         <Home color={COLORS.textMuted} size={22} strokeWidth={2} />
         <Text style={styles.navText}>Home</Text>
       </TouchableOpacity>
       <TouchableOpacity style={styles.navTab}>
         <BarChart3 color={COLORS.gold} size={22} strokeWidth={2.5} />
         <Text style={styles.navTextActive}>Invest</Text>
       </TouchableOpacity>
       
       <View style={styles.fabContainer}>
         <TouchableOpacity style={styles.fabButton} activeOpacity={0.9}>
           <View style={styles.fabDiamond}>
             <View style={styles.fabInnerDot} />
           </View>
         </TouchableOpacity>
       </View>

       <TouchableOpacity style={styles.navTab}>
         <Star color={COLORS.textMuted} size={22} strokeWidth={2} />
         <Text style={styles.navText}>Rewards</Text>
       </TouchableOpacity>
       <TouchableOpacity style={styles.navTab}>
         <Clock color={COLORS.textMuted} size={22} strokeWidth={2} />
         <Text style={styles.navText}>History</Text>
       </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: Platform.OS === 'ios' ? 90 : 70,
    backgroundColor: '#12121A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: '#1F1F29',
    paddingBottom: Platform.OS === 'ios' ? 24 : 0,
  },
  navTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  navTextActive: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.gold,
  },
  fabContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  fabButton: {
    position: 'absolute',
    top: -38,
    width: 56,
    height: 56,
    backgroundColor: '#1C1C24',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.gold,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  fabDiamond: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: COLORS.gold,
    borderRadius: 4,
    transform: [{ rotate: '45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabInnerDot: {
    width: 4,
    height: 4,
    backgroundColor: COLORS.white,
    borderRadius: 2,
  },
});

export default BottomNav;
