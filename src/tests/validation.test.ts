import { describe, it, expect } from 'vitest'
import { blankDraft, validateRecipe, toInput } from '../utils/validation'
import type { RecipeDraft } from '../types/recipe'

export const validDraft: RecipeDraft = {
  title: 'Test recipe', category: 'Lunch', description: 'A tasty and simple test recipe.',
  minutes: '20', servings: '2', ingredients: 'Rice\nCarrots', steps: 'Prepare ingredients\nCook and serve',
}
describe('recipe form validation', () => {
  it('reports all seven empty fields', () => expect(Object.keys(validateRecipe(blankDraft))).toHaveLength(7))
  it('rejects fractional or out-of-range cooking times', () => {
    expect(validateRecipe({ ...validDraft, minutes: '1.5' }).minutes).toBeDefined()
    expect(validateRecipe({ ...validDraft, minutes: '601' }).minutes).toBeDefined()
  })
  it('converts valid form strings to typed recipe data', () => {
    expect(validateRecipe(validDraft)).toEqual({})
    expect(toInput(validDraft)).toMatchObject({ minutes: 20, servings: 2, ingredients: ['Rice','Carrots'] })
  })
})
