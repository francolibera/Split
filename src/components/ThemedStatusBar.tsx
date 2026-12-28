import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../context/ThemeContext';

export function ThemedStatusBar() {
  const { theme } = useTheme();
  return <StatusBar style={theme.isDark ? 'light' : 'dark'} />;
}