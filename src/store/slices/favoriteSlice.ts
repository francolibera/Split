import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface FavoritesState {
  favoriteIds: string[];
  hasHydrated: boolean;
}

const initialState: FavoritesState = {
  favoriteIds: [],
  hasHydrated: false,
}

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const groupId = action.payload;

      const exists = state.favoriteIds.includes(groupId);
      
      if (exists) {
      state.favoriteIds = state.favoriteIds.filter((id) => id !== groupId);
      } else {
      state.favoriteIds.push(groupId);
      }
    },

    clearFavorites: state => {
      state.favoriteIds = [];
    },

    setHasHydrated: (state, action: PayloadAction<boolean>) => {
       state.hasHydrated = action.payload
    },

    setFavorites: (state, action: PayloadAction<string[]>) => {
      state.favoriteIds = action.payload;
    },
  }
})

export const { toggleFavorite, clearFavorites, setHasHydrated, setFavorites } = favoriteSlice.actions;

export default  favoriteSlice.reducer;