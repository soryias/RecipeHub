import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RecipeCard } from '../components/RecipeCard'
import type { Recipe } from '../types/recipe'

const recipe: Recipe = {
  id: 'tomato-pasta',
  title: 'Roasted Tomato Pasta',
  category: 'Dinner',
  description: 'Roasted tomatoes with delicious pasta.',
  minutes: 30, servings: 4,
  ingredients: ['Tomatoes', 'Pasta'],
  steps: ['Roast tomatoes', 'Cook pasta'],
}
const future = { v7_startTransition: true, v7_relativeSplatPath: true }

describe('recipe photos', () => {
  it('loads the matching local image for an original recipe', () => {
    render(<MemoryRouter future={future}><RecipeCard recipe={recipe} /></MemoryRouter>)
    expect(screen.getByRole('img', { name: 'Illustration of Roasted Tomato Pasta' }))
      .toHaveAttribute('src', expect.stringContaining('images/tomato-pasta.webp'))
  })
  it('uses category artwork for new recipes without photographs', () => {
    render(<MemoryRouter future={future}><RecipeCard recipe={{ ...recipe, id: 'new-id' }} /></MemoryRouter>)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('Dinner')).toBeInTheDocument()
  })
  it('falls back to category artwork if a photograph fails to load', () => {
    render(<MemoryRouter future={future}><RecipeCard recipe={recipe} /></MemoryRouter>)
    fireEvent.error(screen.getByRole('img'))
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('Dinner')).toBeInTheDocument()
  })
})
