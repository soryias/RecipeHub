import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
interface Props { recipe: Recipe }
export function RecipeCard({ recipe }: Props) {
  return <article className="recipe-card">
    <div className={`recipe-card-top category-${recipe.category.toLowerCase()}`}>
      <span className="category-label">{recipe.category}</span>
      <span aria-hidden="true" className="recipe-motif">{recipe.category === 'Breakfast' ? '☀' : recipe.category === 'Dessert' ? '✿' : recipe.category === 'Snack' ? '✦' : '✳'}</span>
    </div>
    <div className="recipe-card-body">
      <h2><Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link></h2>
      <p>{recipe.description}</p>
      <div className="recipe-meta"><span>{recipe.minutes} min</span><span>{recipe.servings} servings</span></div>
      <Link className="card-link" to={`/recipes/${recipe.id}`} aria-label={`View recipe: ${recipe.title}`}>View recipe <span aria-hidden="true">↗</span></Link>
    </div>
  </article>
}
