import { useFavouriteStore } from '../store/favouriteStore'
import './FavouriteButton.css'

interface Props {
  recipeId: string
  recipeTitle: string
  showLabel?: boolean
}

export function FavouriteButton({ recipeId, recipeTitle, showLabel = false }: Props) {
  const favourite = useFavouriteStore(state => state.favouriteIds.includes(recipeId))
  const toggleFavourite = useFavouriteStore(state => state.toggleFavourite)

  return (
    <button
      type="button"
      className={`favourite-button${showLabel ? ' favourite-button--inline' : ''}`}
      aria-label={`Favourite ${recipeTitle}`}
      aria-pressed={favourite}
      title={favourite ? 'Remove from favourites' : 'Add to favourites'}
      onClick={() => toggleFavourite(recipeId)}
    >
      <span className="favourite-heart" aria-hidden="true">{favourite ? '♥' : '♡'}</span>
      {showLabel && <span aria-hidden="true">{favourite ? 'Remove favourite' : 'Add to favourites'}</span>}
    </button>
  )
}
