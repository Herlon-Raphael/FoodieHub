import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface DarkModeToggleProps {
  style?: any;
}

export const DarkModeToggle: React.FC<DarkModeToggleProps> = ({ style }) => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <TouchableOpacity 
      style={[styles.button, style]} 
      onPress={toggleDarkMode}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>
        {isDarkMode ? '☀️' : '🌙'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  icon: {
    fontSize: 18,
  },
});