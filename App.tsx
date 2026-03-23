import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import HomeScreen from './src/screens/Home/HomeScreen';
import InvestScreen from './src/screens/Invest/InvestScreen';
import RewardsScreen from './src/screens/Rewards/RewardsScreen';
import HistoryScreen from './src/screens/History/HistoryScreen';
import BottomNav from './src/components/common/BottomNavbar';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <View style={styles.container}>
      {activeTab === 'Home' && <HomeScreen />}
      {activeTab === 'Invest' && <InvestScreen onBack={() => setActiveTab('Home')} />}
      {activeTab === 'Rewards' && <RewardsScreen onBack={() => setActiveTab('Home')} />}
      
      {/* If you add more screens later, keep routing them here */}
      {(activeTab === 'History') && (
        <HistoryScreen onBack={() => setActiveTab('Home')} />
      )}

      <BottomNav activeTab={activeTab} onTabPress={setActiveTab} theme={activeTab === 'History' ? 'light' : 'dark'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B0F',
  },
  placeholder: {
    flex: 1,
  }
});
