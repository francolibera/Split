import {create} from 'zustand';

interface FavoritesState {
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
}

export const useFavoritesStore = create<FavoritesState>((set) => ({
  favoriteIds: [],
  toggleFavorite: (groupId) => 
    set((state) => {
      const exists = state.favoriteIds.includes(groupId);
      return {
        favoriteIds: exists
          ? state.favoriteIds.filter((id) => id !== groupId)
          : [...state.favoriteIds, groupId],
      };
    }),
}));