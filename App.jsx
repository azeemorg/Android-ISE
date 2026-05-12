import React from 'react';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';

// Define the custom theme (Dark Blue and White)
const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1E3A8A', // Dark Blue
    background: '#FFFFFF', // White
    surface: '#F3F4F6', // Light gray for cards
    text: '#0F172A', // Dark slate for text
    accent: '#3B82F6', // Lighter blue for accents
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <AppNavigator />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
