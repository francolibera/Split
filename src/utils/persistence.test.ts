import { describe, expect, it } from 'vitest';
import { parseFavorites, STORAGE_KEYS } from './persistence';

describe('parseFavorites', () => {
  it('lee el formato nuevo de array plano', () => {
    expect(parseFavorites('["g1","g2"]')).toEqual(['g1', 'g2']);
  });

  it('lee el formato vacío del array nuevo', () => {
    expect(parseFavorites('[]')).toEqual([]);
  });

  it('migra el formato viejo de Zustand', () => {
    const legacy = JSON.stringify({
      state: { favoriteIds: ['g1', 'g3'] },
      version: 0,
    });

    expect(parseFavorites(legacy)).toEqual(['g1', 'g3']);
  });

  it('devuelve null ante un JSON inválido', () => {
    expect(parseFavorites('{esto no es json')).toBeNull();
  });

  it('devuelve null si el formato no coincide', () => {
    expect(parseFavorites('{"favoriteIds":["g1"]}')).toBeNull();
    expect(parseFavorites('{"state":{"favoriteIds":"g1"}}')).toBeNull();
    expect(parseFavorites('[1, 2, 3]')).toBeNull();
  });

  it('conserva las claves de persistencia nuevas y viejas', () => {
    expect(STORAGE_KEYS).toEqual({
      favorites: 'favorites-storage',
      legacyFavorites: 'split-favorites-storage',
      theme: 'theme-mode-storage',
      legacyTheme: 'split-theme-mode',
    });
  });
});
