import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TodoProvider } from './src/context/TodoContext';
import { ThemeProvider } from './src/context/ThemeContext';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <TodoProvider>
        <ThemeProvider>
          <StatusBar style='light' />
          <HomeScreen />
        </ThemeProvider>
      </TodoProvider>
    </SafeAreaProvider>
  );
}