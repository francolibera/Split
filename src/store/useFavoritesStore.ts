import {create} from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoritesState {
  favoriteIds: string[];
  hasHydrated: boolean;
  toggleFavorite: (id: string) => void;
  clearFavorites: () => void;
  setHasHydrated: (value: boolean) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({ 
    favoriteIds: [],
    hasHydrated: false,

    toggleFavorite: (groupId) => 
      set((state) => {
        const exists = state.favoriteIds.includes(groupId);
        return {
          favoriteIds: exists
            ? state.favoriteIds.filter((id) => id !== groupId)
            : [...state.favoriteIds, groupId],
        };
      }),

    clearFavorites: () => set({ favoriteIds: [] }),

    setHasHydrated: (value) => set ({ hasHydrated: value }),
    }),
    {
      name: 'split-favorites-storage', 
      storage: createJSONStorage(() => AsyncStorage),

      partialize: (state) => ({ favoriteIds: state.favoriteIds }),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);