import { type ReactNode, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from './hooks';
import { setFavorites, setHasHydrated } from './slices/favoriteSlice';
import { setThemeHasHydrated, setThemeMode } from './slices/themeSlice';
import type { ThemeMode } from '../theme/themes';

const FAVORITES_KEY = 'favorites-storage';
const LEGACY_FAVORITES_KEY = 'split-favorites-storage';

const THEME_KEY = 'theme-mode-storage';
const LEGACY_THEME_KEY = 'split-theme-mode';

function isThemeMode(value: string): value is ThemeMode {
  return value === 'system' || value === 'light' || value === 'dark';
}

function parseFavorites(raw: string): string[] | null {
  try {
    const parsed = JSON.parse(raw);
    // Formato nuevo: string[]
    if (Array.isArray(parsed) && parsed.every((id) => typeof id === 'string')) {
      return parsed;
    }
    // Formato viejo de Zustand: { state: { favoriteIds: string[] }, version: 0 }
    if (
      parsed &&
      typeof parsed === 'object' &&
      Array.isArray(parsed.state?.favoriteIds) &&
      parsed.state.favoriteIds.every((id: unknown) => typeof id === 'string')
    ) {
      return parsed.state.favoriteIds;
    }
    return null;
  } catch {
    return null;
  }
}

interface StorePersistenceProps {
  children: ReactNode;
}

export function StorePersistence({ children }: StorePersistenceProps) {
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  const favoriteIds = useAppSelector((state) => state.favorites.favoriteIds);
  const favoritesHydrated = useAppSelector((state) => state.favorites.hasHydrated);

  const mode = useAppSelector((state) => state.theme.mode);
  const themeHydrated = useAppSelector((state) => state.theme.hasHydrated);

  useEffect(() => {
    const hydrate = async () => {
      // 1. Favoritos
      try {
        const currentFavs = await AsyncStorage.getItem(FAVORITES_KEY);
        if (currentFavs !== null) {
          const parsed = parseFavorites(currentFavs);
          if (parsed) dispatch(setFavorites(parsed));
        } else {
          const legacyFavs = await AsyncStorage.getItem(LEGACY_FAVORITES_KEY);
          if (legacyFavs !== null) {
            const parsed = parseFavorites(legacyFavs);
            if (parsed) {
              dispatch(setFavorites(parsed));
              await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(parsed));
              await AsyncStorage.removeItem(LEGACY_FAVORITES_KEY);
            }
          }
        }
        dispatch(setHasHydrated(true));
      } catch (error) {
        console.error('Error al hidratar favoritos:', error);
        // No marcamos como hidratado para evitar sobrescribir con []
      }

      // 2. Tema
      try {
        const currentTheme = await AsyncStorage.getItem(THEME_KEY);
        if (currentTheme && isThemeMode(currentTheme)) {
          dispatch(setThemeMode(currentTheme));
        } else {
          const legacyTheme = await AsyncStorage.getItem(LEGACY_THEME_KEY);
          if (legacyTheme && isThemeMode(legacyTheme)) {
            dispatch(setThemeMode(legacyTheme));
            await AsyncStorage.setItem(THEME_KEY, legacyTheme);
            await AsyncStorage.removeItem(LEGACY_THEME_KEY);
          }
        }
        dispatch(setThemeHasHydrated(true));
      } catch (error) {
        console.error('Error al hidratar el tema:', error);
        // No marcamos como hidratado para evitar sobrescribir con 'system'
      } finally {
        setIsReady(true);
      }
    };

    hydrate();
  }, [dispatch]);

  useEffect(() => {
    if (!favoritesHydrated) return;
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds)).catch(
      (error) => console.error('Error al guardar favoritos:', error)
    );
  }, [favoriteIds, favoritesHydrated]);

  useEffect(() => {
    if (!themeHydrated) return;
    AsyncStorage.setItem(THEME_KEY, mode).catch((error) =>
      console.error('Error al guardar el tema:', error)
    );
  }, [mode, themeHydrated]);

  if (!isReady) return null;

  return <>{children}</>;
}