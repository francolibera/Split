import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from './hooks';
import { setThemeHasHydrated, setThemeMode } from './slices/themeSlice';
import type { ThemeMode } from '../theme/themes';

const THEME_STORAGE_KEY = 'theme-mode-storage';

function isThemeMode(value: string): value is ThemeMode {
  return value === 'system' || value === 'light' || value === 'dark';
}

export function ThemePersistence() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);
  const hasHydrated = useAppSelector((state) => state.theme.hasHydrated);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (saved && isThemeMode(saved)) {
          dispatch(setThemeMode(saved));
        }
      } catch (error) {
        console.error('Error al cargar el tema:', error);
      } finally {
        dispatch(setThemeHasHydrated(true));
      }
    };

    loadTheme();
  }, [dispatch]);

  useEffect(() => {
    if (!hasHydrated) return;

    AsyncStorage.setItem(THEME_STORAGE_KEY, mode).catch((error) => {
      console.error('Error al guardar el tema:', error);
    });
  }, [mode, hasHydrated]);

  return null;
}