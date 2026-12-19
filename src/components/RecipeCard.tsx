import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import './RecipeCard.css'
import { FavouriteButton } from './FavouriteButton'

interface Props { recipe: Recipe }

// Each original recipe ID matches one local image filename.
// Newly created recipes still use the original decorative fallback.
const photographedRecipes = new Set([
  'tomato-pasta', 'lemon-chicken', 'berry-pancakes', 'chickpea-salad',
  'mushroom-risotto', 'avocado-toast', 'lentil-soup', 'apple-crumble',
  'hummus', 'vegetable-wrap', 'banana-muffins', 'chocolate-mousse',
])

export function RecipeCard({ recipe }: Props) {
  const [imageFailed, setImageFailed] = useState(false)
  const showPhoto = photographedRecipes.has(recipe.id) && !imageFailed
  const photoUrl = `${import.meta.env.BASE_URL}images/${recipe.id}.webp`

  return <article className="recipe-card">
    <div className={`recipe-card-top category-${recipe.category.toLowerCase()}${showPhoto ? ' recipe-card-top--photo' : ''}`}>
      <span className="category-label">{recipe.category}</span>
      {showPhoto ? (
        <img
          className="recipe-card-photo"
          src={photoUrl}
          alt={`Illustration of ${recipe.title}`}
          width={362}
          height={362}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span aria-hidden="true" className="recipe-motif">
          {recipe.category === 'Breakfast' ? '☀' : recipe.category === 'Dessert' ? '✿' : recipe.category === 'Snack' ? '✦' : '✳'}
        </span>
      )}
      <FavouriteButton recipeId={recipe.id} recipeTitle={recipe.title} />
    </div>
    <div className="recipe-card-body">
      <h2><Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link></h2>
      <p>{recipe.description}</p>
      <div className="recipe-meta"><span>{recipe.minutes} min</span><span>{recipe.servings} servings</span></div>
      <Link className="card-link" to={`/recipes/${recipe.id}`} aria-label={`View recipe: ${recipe.title}`}>View recipe <span aria-hidden="true">↗</span></Link>
    </div>
  </article>
}
