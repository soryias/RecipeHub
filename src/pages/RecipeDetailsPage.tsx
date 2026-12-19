import { Link, useParams } from 'react-router-dom'
import { useRecipeStore } from '../store/recipeStore'
import { useAuthStore } from '../store/authStore'
import { CollectionState } from '../components/CollectionState'
import { StatusPanel } from '../components/StatusPanel'
import { FavouriteButton } from '../components/FavouriteButton'
export function RecipeDetailsPage() {
  const { id } = useParams()
  const recipe = useRecipeStore(s => s.recipes.find(r => r.id === id))
  const session = useAuthStore(s => s.session)
  return <CollectionState>{recipe ? <>
    <Link className="back-link" to="/recipes">← All recipes</Link>
    <header className={`detail-hero category-${recipe.category.toLowerCase()}`}>
      <span className="category-label">{recipe.category}</span><h1>{recipe.title}</h1><p>{recipe.description}</p>
      <div className="detail-meta"><span><strong>{recipe.minutes}</strong> minutes</span><span><strong>{recipe.servings}</strong> servings</span></div>
      <div className="recipe-detail-actions">
        <FavouriteButton recipeId={recipe.id} recipeTitle={recipe.title} showLabel />
        {session && <Link className="button button--primary" to={`/recipes/${recipe.id}/edit`}>Edit recipe</Link>}
      </div>
    </header>
    <div className="detail-grid"><section className="detail-panel"><h2>Ingredients</h2><ul className="ingredients">{recipe.ingredients.map((item, index) => <li key={index}>{item}</li>)}</ul></section>
    <section className="detail-panel"><h2>Method</h2><ol className="steps">{recipe.steps.map((step, index) => <li key={index}>{step}</li>)}</ol></section></div>
    </> : <StatusPanel kind="empty" title="Recipe not found" message="This recipe may have been deleted."><Link className="button button--primary" to="/recipes">Browse recipes</Link></StatusPanel>}</CollectionState>
}
