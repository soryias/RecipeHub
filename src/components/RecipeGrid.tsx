import type { Recipe } from '../types/recipe'
import { RecipeCard } from './RecipeCard'
interface Props { recipes: Recipe[] }
export function RecipeGrid({ recipes }: Props) {
  return <div className="recipe-grid">{recipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}</div>
}
