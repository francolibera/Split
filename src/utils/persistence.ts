export const STORAGE_KEYS = {
  favorites: 'favorites-storage',
  legacyFavorites: 'split-favorites-storage',
  theme: 'theme-mode-storage',
  legacyTheme: 'split-theme-mode',
} as const;

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item: unknown) => typeof item === 'string')
  );
}

export function parseFavorites(raw: string): string[] | null {
  try {
    const parsed: unknown = JSON.parse(raw);

    // Formato nuevo: string[]
    if (isStringArray(parsed)) {
      return parsed;
    }

    // Formato viejo de Zustand: { state: { favoriteIds: string[] }, version: 0 }
    if (parsed && typeof parsed === 'object' && 'state' in parsed) {
      const state = parsed.state;

      if (state && typeof state === 'object' && 'favoriteIds' in state) {
        const favoriteIds = state.favoriteIds;

        if (isStringArray(favoriteIds)) {
          return favoriteIds;
        }
      }
    }

    return null;
  } catch {
    return null;
  }
}
