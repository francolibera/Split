import { type ReactNode, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from './hooks';
import { setFavorites, setHasHydrated } from './slices/favoriteSlice';
import { setThemeHasHydrated, setThemeMode } from './slices/themeSlice';
import { isThemeMode } from '../utils/theme';
import { parseFavorites, STORAGE_KEYS } from '../utils/persistence';
import {
  selectFavoriteIds,
  selectFavoritesHydrated,
  selectThemeMode,
  selectThemeHydrated,
} from './selectors';

interface StorePersistenceProps {
  children: ReactNode;
}

export function StorePersistence({ children }: StorePersistenceProps) {
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  const favoriteIds = useAppSelector(selectFavoriteIds);
  const favoritesHydrated = useAppSelector(selectFavoritesHydrated);
  const mode = useAppSelector(selectThemeMode);
  const themeHydrated = useAppSelector(selectThemeHydrated);

  useEffect(() => {
    const hydrate = async () => {
      // 1. Favoritos
      try {
        const currentFavs = await AsyncStorage.getItem(STORAGE_KEYS.favorites);
        if (currentFavs !== null) {
          const parsed = parseFavorites(currentFavs);
          if (parsed) dispatch(setFavorites(parsed));
        } else {
          const legacyFavs = await AsyncStorage.getItem(
            STORAGE_KEYS.legacyFavorites
          );
          if (legacyFavs !== null) {
            const parsed = parseFavorites(legacyFavs);
            if (parsed) {
              dispatch(setFavorites(parsed));
              await AsyncStorage.setItem(
                STORAGE_KEYS.favorites,
                JSON.stringify(parsed)
              );
              await AsyncStorage.removeItem(STORAGE_KEYS.legacyFavorites);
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
        const currentTheme = await AsyncStorage.getItem(STORAGE_KEYS.theme);
        if (currentTheme && isThemeMode(currentTheme)) {
          dispatch(setThemeMode(currentTheme));
        } else {
          const legacyTheme = await AsyncStorage.getItem(
            STORAGE_KEYS.legacyTheme
          );
          if (legacyTheme && isThemeMode(legacyTheme)) {
            dispatch(setThemeMode(legacyTheme));
            await AsyncStorage.setItem(STORAGE_KEYS.theme, legacyTheme);
            await AsyncStorage.removeItem(STORAGE_KEYS.legacyTheme);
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
    AsyncStorage.setItem(
      STORAGE_KEYS.favorites,
      JSON.stringify(favoriteIds)
    ).catch((error) => console.error('Error al guardar favoritos:', error));
  }, [favoriteIds, favoritesHydrated]);

  useEffect(() => {
    if (!themeHydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.theme, mode).catch((error) =>
      console.error('Error al guardar el tema:', error)
    );
  }, [mode, themeHydrated]);

  if (!isReady) return null;

  return <>{children}</>;
}