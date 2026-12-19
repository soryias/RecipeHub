// Favourites are saved separately from the recipe collection and demo login.
export const FAVOURITES_KEY = 'recipehub-favourites-v1'

export function readFavouriteIds(): string[] {
  const saved = localStorage.getItem(FAVOURITES_KEY)
  if (saved === null) return []

  const parsed: unknown = JSON.parse(saved)
  if (!Array.isArray(parsed) || !parsed.every(id => typeof id === 'string' && id.trim() !== '')) {
    throw new Error('Stored favourite IDs are invalid.')
  }

  return [...new Set(parsed)]
}

export function writeFavouriteIds(ids: string[]): void {
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(ids))
}
