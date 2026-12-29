import { describe, expect, it } from 'vitest';
import { isThemeMode } from './theme';

describe('isThemeMode', () => {
  it.each(['system', 'light', 'dark'])(
    'acepta el modo válido %s',
    (mode) => {
      expect(isThemeMode(mode)).toBe(true);
    }
  );

  it.each(['', 'blue', 'SYSTEM', 'auto', 'null'])(
    'rechaza el valor inválido %s',
    (mode) => {
      expect(isThemeMode(mode)).toBe(false);
    }
  );
});
