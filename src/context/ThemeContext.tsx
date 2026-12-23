import { useColorScheme } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setThemeMode } from '../store/slices/themeSlice';
import { lightTheme, darkTheme, type ThemeMode } from '../theme/themes';

export function useTheme() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);
  const systemScheme = useColorScheme();
  

  const isDark =
    mode === 'dark' || (mode === 'system' && systemScheme === 'dark');
  const theme = isDark ? darkTheme : lightTheme;

  const setMode = (newMode: ThemeMode) => {
    dispatch(setThemeMode(newMode));
  };

  return { theme, mode, setMode };
}