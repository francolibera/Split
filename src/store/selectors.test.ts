import { describe, expect, it } from 'vitest';
import type { RootState } from './store';
import {
  selectFavoriteIds,
  selectFavoritesHydrated,
  selectIsFavorite,
  selectThemeHydrated,
  selectThemeMode,
} from './selectors';

const state: RootState = {
  favorites: {
    favoriteIds: ['g1', 'g3'],
    hasHydrated: true,
  },
  theme: {
    mode: 'dark',
    hasHydrated: true,
  },
};

describe('selectors', () => {
  it('selecciona los ids de favoritos', () => {
    expect(selectFavoriteIds(state)).toEqual(['g1', 'g3']);
  });

  it('selecciona si la hidratación de favoritos terminó', () => {
    expect(selectFavoritesHydrated(state)).toBe(true);
  });

  it('indica si un grupo es favorito', () => {
    expect(selectIsFavorite('g1')(state)).toBe(true);
    expect(selectIsFavorite('g2')(state)).toBe(false);
  });

  it('selecciona el modo de tema', () => {
    expect(selectThemeMode(state)).toBe('dark');
  });

  it('selecciona si la hidratación del tema terminó', () => {
    expect(selectThemeHydrated(state)).toBe(true);
  });
});
