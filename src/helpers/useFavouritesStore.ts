import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IFavorites {
  items: string[];
  toggleFavourite: (item: string) => void;
}

export const useFavoritesStore = create(
  persist<IFavorites>(
    (set) => ({
      items: [],
      toggleFavourite: (item) => {
        set((state) => {
          const index = state.items.indexOf(item);
          if (index !== -1) {
            return {
              items: state.items.filter((favorite) => favorite !== item),
            };
          } else {
            return { items: [...state.items, item] };
          }
        });
      },
    }),
    {
      name: "favorites-storage", // Give a unique name for local storage
    },
  ),
);
