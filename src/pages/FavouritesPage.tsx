import { Link } from 'react-router-dom'
import { PageHeading } from '../components/PageHeading'
import { CollectionState } from '../components/CollectionState'
import { RecipeGrid } from '../components/RecipeGrid'
import { StatusPanel } from '../components/StatusPanel'
import { useRecipeStore } from '../store/recipeStore'
import { useFavouriteStore } from '../store/favouriteStore'

export function FavouritesPage() {
  const recipes = useRecipeStore(state => state.recipes)
  const favouriteIds = useFavouriteStore(state => state.favouriteIds)

  // Use current recipe records so edits are reflected and deleted recipes
  // are never displayed, even if their ID remains selected.
  const favourites = recipes.filter(recipe => favouriteIds.includes(recipe.id))

  return <>
    <PageHeading
      title="Favourites"
      description="Keep all your favourite recipes together in one place."
      action={<Link className="button button--primary" to="/recipes">Browse all recipes</Link>}
    />
    <CollectionState>
      <p className="results" aria-live="polite">
        {favourites.length} {favourites.length === 1 ? 'favourite recipe' : 'favourite recipes'}
      </p>
      {favourites.length > 0
        ? <RecipeGrid recipes={favourites} />
        : <StatusPanel
            kind="empty"
            title="No favourites yet"
            message="Select the heart on a recipe card to add it to this page."
          >
            <Link className="button button--primary" to="/recipes">Explore recipes</Link>
          </StatusPanel>}
    </CollectionState>
  </>
}
