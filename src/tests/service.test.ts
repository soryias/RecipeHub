import { describe, it, expect, vi } from 'vitest'
import { fetchRecipes, createRecipe, updateRecipe, deleteRecipe } from '../services/recipeService'
import type { Recipe } from '../types/recipe'
const seed: Recipe = { id: '1', title: 'Soup', category: 'Lunch', description: 'A lovely vegetable soup.', minutes: 20, servings: 2, ingredients: ['Water','Carrots'], steps: ['Chop','Cook'] }
describe('recipe service', () => {
  it('fetches and validates the seed data', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => [seed] })
    vi.stubGlobal('fetch', fetchMock)
    expect(await fetchRecipes()).toEqual([seed])
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('data/recipes.json'))
  })
  it('handles an unsuccessful HTTP response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    await expect(fetchRecipes()).rejects.toThrow('Could not load recipes')
  })
  it('rejects malformed JSON data', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [{ id: 5 }] }))
    await expect(fetchRecipes()).rejects.toThrow('expected format')
  })
  it('creates, persists, edits and deletes a recipe immutably', async () => {
    const { id: _id, ...input } = seed
    const added = await createRecipe([seed], { ...input, title: 'Carrot soup' })
    expect(added).toHaveLength(2)
    expect(added[0]).toEqual(seed)
    const edited = await updateRecipe(added, added[1].id, {...input, title: 'Updated soup'})
    expect(edited[1].title).toBe('Updated soup')
    expect(added[1].title).toBe('Carrot soup')
    const removed = await deleteRecipe(edited, edited[1].id)
    expect(removed).toEqual([seed])
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [] }))
    expect(await fetchRecipes()).toEqual([seed])
  })
  it('rejects updating a missing recipe', async () => {
    const { id: _id, ...input } = seed
    await expect(updateRecipe([seed], 'missing', input)).rejects.toThrow('no longer exists')
  })
})
