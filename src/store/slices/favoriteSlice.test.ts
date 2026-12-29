import { describe, expect, it } from 'vitest';
import reducer, {
  clearFavorites,
  setFavorites,
  setHasHydrated,
  toggleFavorite,
} from './favoriteSlice';

describe('favoriteSlice', () => {
  it('devuelve el estado inicial', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual({
      favoriteIds: [],
      hasHydrated: false,
    });
  });

  it('agrega un favorito cuando el grupo no estaba marcado', () => {
    const state = reducer(undefined, toggleFavorite('g1'));

    expect(state).toEqual({
      favoriteIds: ['g1'],
      hasHydrated: false,
    });
  });

  it('quita un favorito cuando el grupo ya estaba marcado', () => {
    const initialState = {
      favoriteIds: ['g1', 'g2'],
      hasHydrated: true,
    };

    const state = reducer(initialState, toggleFavorite('g1'));

    expect(state).toEqual({
      favoriteIds: ['g2'],
      hasHydrated: true,
    });
    expect(initialState.favoriteIds).toEqual(['g1', 'g2']);
  });

  it('limpia todos los favoritos sin modificar el estado anterior', () => {
    const initialState = {
      favoriteIds: ['g1', 'g2'],
      hasHydrated: true,
    };

    const state = reducer(initialState, clearFavorites());

    expect(state).toEqual({
      favoriteIds: [],
      hasHydrated: true,
    });
    expect(initialState.favoriteIds).toEqual(['g1', 'g2']);
  });

  it('reemplaza la lista de favoritos con setFavorites', () => {
    const state = reducer(
      { favoriteIds: ['g1'], hasHydrated: true },
      setFavorites(['g2', 'g3'])
    );

    expect(state.favoriteIds).toEqual(['g2', 'g3']);
  });

  it('actualiza la bandera de hidratación', () => {
    const hydrated = reducer(undefined, setHasHydrated(true));
    const notHydrated = reducer(hydrated, setHasHydrated(false));

    expect(hydrated.hasHydrated).toBe(true);
    expect(notHydrated.hasHydrated).toBe(false);
  });
});
