import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { RecipeForm } from '../components/RecipeForm'
import { isDuplicateTitle, toDraft, validateRecipe } from '../utils/validation'
import { createRecipe, updateRecipe } from '../services/recipeService'
import type { Recipe } from '../types/recipe'

const pasta: Recipe = {
  id: 'pasta', title: 'Tomato Pasta', category: 'Dinner',
  description: 'Pasta with tomatoes and fresh basil.', minutes: 25, servings: 2,
  ingredients: ['Pasta', 'Tomatoes'], steps: ['Cook pasta', 'Add tomatoes'],
}
const soup: Recipe = { ...pasta, id: 'soup', title: 'Carrot Soup' }
const future = { v7_startTransition: true, v7_relativeSplatPath: true }

describe('duplicate recipe validation', () => {
  it('compares recipe names without case or repeated spaces', () => {
    expect(isDuplicateTitle('  TOMATO   PASTA ', ['Tomato Pasta'])).toBe(true)
    expect(isDuplicateTitle('Tomato Soup', ['Tomato Pasta'])).toBe(false)
    expect(validateRecipe(toDraft(pasta), ['tomato pasta']).title).toContain('already exists')
  })

  it('shows duplicate-name feedback and prevents saving an invalid edit', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn().mockResolvedValue(undefined)
    render(<MemoryRouter future={future}>
      <RecipeForm initial={pasta} existingTitles={['Carrot Soup']} onSave={onSave} saving={false} />
    </MemoryRouter>)

    const title = screen.getByLabelText('Recipe name')
    const save = screen.getByRole('button', { name: 'Save changes' })
    expect(save).toBeEnabled()
    await user.clear(title)
    await user.type(title, 'CARROT  SOUP')
    await user.tab()
    expect(screen.getByText('A recipe with this name already exists. Choose a different name.')).toBeInTheDocument()
    expect(save).toBeDisabled()
    expect(onSave).not.toHaveBeenCalled()

    await user.clear(title)
    await user.type(title, 'Fresh Tomato Pasta')
    expect(save).toBeEnabled()
  })

  it('rejects duplicates in the create service without updating storage', async () => {
    const { id: _id, ...input } = pasta
    await expect(createRecipe([pasta], { ...input, title: ' TOMATO  PASTA ' }))
      .rejects.toThrow('already exists')
    expect(localStorage.getItem('recipehub-recipes-v1')).toBeNull()
  })

  it('allows an unchanged title during an edit but rejects another recipe name', async () => {
    const { id: _id, ...input } = pasta
    const updated = await updateRecipe([pasta, soup], pasta.id, { ...input, minutes: 30 })
    expect(updated[0].title).toBe('Tomato Pasta')
    expect(updated[0].minutes).toBe(30)
    await expect(updateRecipe([pasta, soup], pasta.id, { ...input, title: 'CARROT SOUP' }))
      .rejects.toThrow('already exists')
  })
})
