import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import LottieView from 'lottie-react-native';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    // Navigate to Login after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <LottieView
        source={require('../assets/splash-anim.json')}
        autoPlay
        loop
        style={styles.animation}
      />
      <Text variant="headlineMedium" style={styles.title}>AI Voice Debate</Text>
      <Text variant="bodyLarge" style={styles.subtitle}>Practice & Improve</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: 250,
    height: 250,
  },
  title: {
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginTop: 20,
  },
  subtitle: {
    color: '#64748B',
    marginTop: 8,
  },
});
