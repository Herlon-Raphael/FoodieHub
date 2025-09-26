import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: ColorScheme;
}

interface ColorScheme {
  background: string;
  surface: string;
  primary: string;
  text: string;
  textSecondary: string;
  border: string;
  shadow: string;
  card: string;
  success: string;
  error: string;
}

const lightColors: ColorScheme = {
  background: '#f8f9fa',
  surface: '#ffffff',
  primary: '#EA1D2C',
  text: '#333333',
  textSecondary: '#666666',
  border: '#eeeeee',
  shadow: '#000000',
  card: '#ffffff',
  success: '#00A859',
  error: '#FF6B6B',
};

const darkColors: ColorScheme = {
  background: '#121212',
  surface: '#1e1e1e',
  primary: '#EA1D2C',
  text: '#ffffff',
  textSecondary: '#cccccc',
  border: '#333333',
  shadow: '#000000',
  card: '#2d2d2d',
  success: '#00A859',
  error: '#FF6B6B',
};

const ThemeContext = createContext<ThemeContextType>({
  isDarkMode: false,
  toggleDarkMode: () => {},
  colors: lightColors,
});

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const colorScheme = Appearance.getColorScheme();
    setIsDarkMode(colorScheme === 'dark');

    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setIsDarkMode(colorScheme === 'dark');
    });

    return () => subscription?.remove();
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const colors = isDarkMode ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};