import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, Platform } from 'react-native';
import { HomeScreen, HistoryScreen } from './src/screens';
import { COLORS } from './src/constants/theme';

type Screen = 'home' | 'history';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const navigateToHistory = () => setCurrentScreen('history');
  const navigateToHome = () => setCurrentScreen('home');

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen === 'home' ? (
        <HomeScreen onNavigateHistory={navigateToHistory} />
      ) : (
        <HistoryScreen onNavigateBack={navigateToHome} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
});
