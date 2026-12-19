import { beforeEach, describe, expect, it, vi } from 'vitest'
import { FAVOURITES_KEY } from '../services/favouriteStorage'
import { useFavouriteStore } from '../store/favouriteStore'

beforeEach(() => {
  localStorage.clear()
  useFavouriteStore.setState({ favouriteIds: [], hydrated: false, storageError: '' })
})

describe('favourites persistence', () => {
  it('saves selected IDs and restores them after a simulated refresh', () => {
    useFavouriteStore.getState().toggleFavourite('tomato-pasta')
    useFavouriteStore.getState().toggleFavourite('berry-pancakes')
    expect(JSON.parse(localStorage.getItem(FAVOURITES_KEY)!)).toEqual([
      'tomato-pasta', 'berry-pancakes',
    ])

    // Simulate a new React app with empty in-memory state.
    useFavouriteStore.setState({ favouriteIds: [], hydrated: false })
    useFavouriteStore.getState().loadFavourites()
    expect(useFavouriteStore.getState().favouriteIds).toEqual([
      'tomato-pasta', 'berry-pancakes',
    ])
    expect(useFavouriteStore.getState().hydrated).toBe(true)
  })

  it('also persists the removal of a favourite', () => {
    useFavouriteStore.getState().toggleFavourite('tomato-pasta')
    useFavouriteStore.getState().toggleFavourite('tomato-pasta')
    expect(JSON.parse(localStorage.getItem(FAVOURITES_KEY)!)).toEqual([])
  })

  it('recovers gracefully from invalid stored data', () => {
    localStorage.setItem(FAVOURITES_KEY, '{"wrong":"shape"}')
    useFavouriteStore.getState().loadFavourites()
    expect(useFavouriteStore.getState().favouriteIds).toEqual([])
    expect(useFavouriteStore.getState().storageError).toContain('could not be restored')
  })

  it('preserves in-memory favourites and reports a storage write failure', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => null,
      setItem: () => { throw new Error('Storage blocked') },
    })
    useFavouriteStore.getState().toggleFavourite('tomato-pasta')
    expect(useFavouriteStore.getState().favouriteIds).toEqual(['tomato-pasta'])
    expect(useFavouriteStore.getState().storageError).toContain('could not be saved')
  })
})
