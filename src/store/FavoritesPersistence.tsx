import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from './hooks';
import { setFavorites, setHasHydrated } from './slices/favoriteSlice';

//hecho por la IA para no hacer un quilombo entre lo q tenia con zustand ni tener q descargarme el persist-redux con mas quilombo.

const FAVORITES_STORAGE_KEY = 'favorites-storage';

export function FavoritesPersistence() {
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector((state) => state.favorites.favoriteIds);
  const hasHydrated = useAppSelector((state) => state.favorites.hasHydrated);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const saved = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            dispatch(setFavorites(parsed));
          }
        }
      } catch (error) {
        console.error('Error al cargar favoritos:', error);
      } finally {
        dispatch(setHasHydrated(true));
      }
    };

    loadFavorites();
  }, [dispatch]);

  useEffect(() => {
    if (!hasHydrated) return;

    AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(favoriteIds)
    ).catch((error) => {
      console.error('Error al guardar favoritos:', error);
    });
  }, [favoriteIds, hasHydrated]);

  return null;
}