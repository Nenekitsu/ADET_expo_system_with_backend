import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Theme = 'light' | 'dark';
type ThemeContextType = { theme: Theme; isDark: boolean; setTheme: (theme: Theme) => Promise<void>; };
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  useEffect(() => { AsyncStorage.getItem('app-theme').then(value => { if (value === 'light' || value === 'dark') setThemeState(value); }).catch(() => {}); }, []);
  const setTheme = async (value: Theme) => { setThemeState(value); await AsyncStorage.setItem('app-theme', value); };
  const value = useMemo(() => ({ theme, isDark: theme === 'dark', setTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
