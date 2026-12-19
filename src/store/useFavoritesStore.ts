import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface FavoritesState {
  favoriteIds: string[];
  hasHydrated: boolean;
  toggleFavorite: (id: string) => void;
  clearFavorites: () => void;
  setHasHydrated: (value: boolean) => void;
}

// Estado de la app - Armate una sola store global, fijate de armarte un archivo con getters, setters, tipados. Asi queda prolijko y escalable

// Entender patron redux - Usate redux toolkit

// _Utils las funciones siempre en una carpeta de Utils
// _Hooks los hooks siempre en una carpeta de Hooks

// Paso 1:
// Armar una estructura de carpetas más prolija
// Te armes una store global y te fijes que estado va ahi
// Si queres, que te armes un monorepo y un paquete con las cosas que NO dependen de la app en si (dominio, util)
//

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

      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "split-favorites-storage",
      storage: createJSONStorage(() => AsyncStorage),

      partialize: (state) => ({ favoriteIds: state.favoriteIds }),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
