import { useColorScheme } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectThemeMode } from '../store/selectors';
import { setThemeMode } from '../store/slices/themeSlice';
import { lightTheme, darkTheme, type ThemeMode } from '../theme/themes';

export function useTheme() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(selectThemeMode);
  const systemScheme = useColorScheme();

  const isDark =
    mode === 'dark' || (mode === 'system' && systemScheme === 'dark');
  const theme = isDark ? darkTheme : lightTheme;

  const setMode = (newMode: ThemeMode) => {
    dispatch(setThemeMode(newMode));
  };

  return { theme, mode, setMode };
}