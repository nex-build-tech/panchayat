import React from 'react';
import { StatusBar as RNStatusBar } from 'expo-status-bar';
import { useTheme } from '@hooks/useTheme';

export const AppStatusBar: React.FC = () => {
  const { isDark } = useTheme();
  return (
    <RNStatusBar
      style={isDark ? 'light' : 'dark'}
      backgroundColor="transparent"
      translucent
    />
  );
};
