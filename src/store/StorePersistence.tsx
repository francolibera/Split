import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from './hooks';
import { setFavorites, setHasHydrated } from './slices/favoriteSlice';
import { setThemeHasHydrated, setThemeMode } from './slices/themeSlice';
import type { ThemeMode } from '../theme/themes';

const FAVORITES_STORAGE_KEY = 'favorites-storage';
const THEME_STORAGE_KEY = 'theme-mode-storage';

function isThemeMode(value: string): value is ThemeMode {
  return value === 'system' || value === 'light' || value === 'dark';
}

export function StorePersistence() {
  const dispatch = useAppDispatch();

  const favoriteIds = useAppSelector((state) => state.favorites.favoriteIds);
  const favoritesHydrated = useAppSelector(
    (state) => state.favorites.hasHydrated
  );

  const mode = useAppSelector((state) => state.theme.mode);
  const themeHydrated = useAppSelector((state) => state.theme.hasHydrated);

  // 1. Hidratación inicial en paralelo
  useEffect(() => {
    const hydrateStore = async () => {
      try {
        const [savedFavorites, savedTheme] = await Promise.all([
          AsyncStorage.getItem(FAVORITES_STORAGE_KEY),
          AsyncStorage.getItem(THEME_STORAGE_KEY),
        ]);

        if (savedFavorites) {
          const parsed = JSON.parse(savedFavorites);
          if (Array.isArray(parsed)) {
            dispatch(setFavorites(parsed));
          }
        }

        if (savedTheme && isThemeMode(savedTheme)) {
          dispatch(setThemeMode(savedTheme));
        }
      } catch (error) {
        console.error('Error al hidratar la store:', error);
      } finally {
        dispatch(setHasHydrated(true));
        dispatch(setThemeHasHydrated(true));
      }
    };

    hydrateStore();
  }, [dispatch]);

  // 2. Guardar favoritos solo cuando cambian
  useEffect(() => {
    if (!favoritesHydrated) return;

    AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(favoriteIds)
    ).catch((error) => {
      console.error('Error al guardar favoritos:', error);
    });
  }, [favoriteIds, favoritesHydrated]);

  // 3. Guardar tema solo cuando cambia
  useEffect(() => {
    if (!themeHydrated) return;

    AsyncStorage.setItem(THEME_STORAGE_KEY, mode).catch((error) => {
      console.error('Error al guardar el tema:', error);
    });
  }, [mode, themeHydrated]);

  return null;
}