import type { RootState } from './store';

// Favoritos
export const selectFavoriteIds = (state: RootState) =>
  state.favorites.favoriteIds;

export const selectFavoritesHydrated = (state: RootState) =>
  state.favorites.hasHydrated;

export const selectIsFavorite = (groupId: string) => (state: RootState) =>
  state.favorites.favoriteIds.includes(groupId);

// Tema
export const selectThemeMode = (state: RootState) => state.theme.mode;

export const selectThemeHydrated = (state: RootState) =>
  state.theme.hasHydrated;