import { create } from 'zustand'

interface FavouriteState {
  favouriteIds: string[]
  toggleFavourite: (id: string) => void
}

// Save recipe IDs rather than copies of the whole recipe.
// Zustand shares these selections between the home, list and detail pages.
export const useFavouriteStore = create<FavouriteState>(set => ({
  favouriteIds: [],
  toggleFavourite: id => set(state => ({
    favouriteIds: state.favouriteIds.includes(id)
      ? state.favouriteIds.filter(favouriteId => favouriteId !== id)
      : [...state.favouriteIds, id],
  })),
}))
