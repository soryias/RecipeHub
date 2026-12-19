import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { FavouritesPage } from '../pages/FavouritesPage'
import { useFavouriteStore } from '../store/favouriteStore'
import { useRecipeStore } from '../store/recipeStore'
import type { Recipe } from '../types/recipe'

const recipe: Recipe = {
  id: 'tomato-pasta', title: 'Roasted Tomato Pasta', category: 'Dinner',
  description: 'Pasta with roasted tomatoes and basil.',
  minutes: 30, servings: 4,
  ingredients: ['Tomatoes', 'Pasta'], steps: ['Roast tomatoes', 'Cook pasta'],
}
const other: Recipe = { ...recipe, id: 'soup', title: 'Vegetable Soup' }
const future = { v7_startTransition: true, v7_relativeSplatPath: true }

beforeEach(() => {
  useFavouriteStore.setState({ favouriteIds: [] })
  useRecipeStore.setState({ recipes: [recipe, other], status: 'success', error: '', saving: false })
})

function renderPage() {
  return render(<MemoryRouter future={future}><FavouritesPage /></MemoryRouter>)
}

describe('favourites page', () => {
  it('shows an empty state and a link to browse when nothing is selected', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: 'No favourites yet' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explore recipes' })).toHaveAttribute('href', '/recipes')
  })

  it('shows selected recipes and excludes unselected or deleted recipes', () => {
    useFavouriteStore.setState({ favouriteIds: [recipe.id, 'deleted-id'] })
    renderPage()
    expect(screen.getByRole('heading', { name: recipe.title })).toBeInTheDocument()
    expect(screen.queryByText(other.title)).not.toBeInTheDocument()
    expect(screen.getByText('1 favourite recipe')).toBeInTheDocument()
  })

  it('removes a recipe from the page when its favourite is toggled off', async () => {
    useFavouriteStore.setState({ favouriteIds: [recipe.id] })
    const user = userEvent.setup()
    renderPage()
    await user.click(screen.getByRole('button', { name: `Favourite ${recipe.title}` }))
    expect(screen.getByRole('heading', { name: 'No favourites yet' })).toBeInTheDocument()
  })
})
