import { configureStore } from "@reduxjs/toolkit";
import favoriteReducer from './slices/favoriteSlice';
import themeReducer from './slices/themeSlice';



export const store = configureStore({
  reducer: {
    favorites: favoriteReducer,
    theme: themeReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;