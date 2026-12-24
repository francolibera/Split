import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ThemeMode } from '../../theme/themes';

interface ThemeState {
  mode: ThemeMode,
  hasHydrated: boolean,
}

const initialState: ThemeState = {
 mode: 'system',
 hasHydrated: false,
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
    },
    setThemeHasHydrated: (state, action: PayloadAction<boolean>) => {
      state.hasHydrated = action.payload
    }
  }
})

export const {setThemeMode, setThemeHasHydrated} = themeSlice.actions;
export default themeSlice.reducer