import { describe, expect, it } from 'vitest';
import reducer, { setThemeHasHydrated, setThemeMode } from './themeSlice';

describe('themeSlice', () => {
  it('devuelve el estado inicial con modo sistema sin hidratar', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual({
      mode: 'system',
      hasHydrated: false,
    });
  });

  it.each(['light', 'dark', 'system'] as const)(
    'cambia el modo de tema a %s',
    (mode) => {
      const state = reducer(undefined, setThemeMode(mode));

      expect(state.mode).toBe(mode);
      expect(state.hasHydrated).toBe(false);
    }
  );

  it('no modifica el estado anterior al cambiar el tema', () => {
    const initialState = { mode: 'system' as const, hasHydrated: true };

    const state = reducer(initialState, setThemeMode('dark'));

    expect(state.mode).toBe('dark');
    expect(initialState.mode).toBe('system');
  });

  it('actualiza la bandera de hidratación del tema', () => {
    const hydrated = reducer(undefined, setThemeHasHydrated(true));
    const notHydrated = reducer(hydrated, setThemeHasHydrated(false));

    expect(hydrated.hasHydrated).toBe(true);
    expect(notHydrated.hasHydrated).toBe(false);
  });
});
