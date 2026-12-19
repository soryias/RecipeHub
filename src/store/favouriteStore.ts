import { create } from 'zustand'
import { readFavouriteIds, writeFavouriteIds } from '../services/favouriteStorage'

interface FavouriteState {
  favouriteIds: string[]
  hydrated: boolean
  storageError: string
  loadFavourites: () => void
  toggleFavourite: (id: string) => void
}

// Store only recipe IDs so favourites always use the latest recipe details.
// Load once when the app starts, and handle unavailable or invalid storage.
export const useFavouriteStore = create<FavouriteState>((set, get) => ({
  favouriteIds: [],
  hydrated: false,
  storageError: '',

  loadFavourites: () => {
    if (get().hydrated) return
    try {
      set({ favouriteIds: readFavouriteIds(), hydrated: true, storageError: '' })
    } catch {
      set({
        favouriteIds: [],
        hydrated: true,
        storageError: 'Saved favourites could not be restored. Select your favourites again.',
      })
    }
  },

  toggleFavourite: id => {
    const current = get().favouriteIds
    const next = current.includes(id)
      ? current.filter(favouriteId => favouriteId !== id)
      : [...current, id]

    try {
      writeFavouriteIds(next)
      set({ favouriteIds: next, storageError: '' })
    } catch {
      // Favourites still work during navigation even if persistent storage is blocked.
      set({
        favouriteIds: next,
        storageError: 'Favourites could not be saved on this device. Recent changes may be lost when you refresh.',
      })
    }
  },
}))
