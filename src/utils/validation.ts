import type { FieldErrors, Recipe, RecipeDraft, RecipeInput } from '../types/recipe'
import { categories } from '../types/recipe'
export const blankDraft: RecipeDraft = {
  title: '', category: '', description: '', minutes: '', servings: '', ingredients: '', steps: '',
}
const lines = (value: string) => value.split('\n').map(line => line.trim()).filter(Boolean)
const integerIn = (value: string, min: number, max: number) =>
  value.trim() !== '' && Number.isInteger(Number(value)) && Number(value) >= min && Number(value) <= max

// Ignore letter case and repeated spaces when comparing titles.
export function normaliseRecipeTitle(title: string): string {
  return title.trim().replace(/\s+/g, ' ').toLowerCase()
}

export function isDuplicateTitle(title: string, existingTitles: readonly string[]): boolean {
  const normalised = normaliseRecipeTitle(title)
  return existingTitles.some(existing => normaliseRecipeTitle(existing) === normalised)
}

export function validateRecipe(draft: RecipeDraft, existingTitles: readonly string[] = []): FieldErrors {
  const errors: FieldErrors = {}
  if (draft.title.trim().length < 3 || draft.title.trim().length > 70) errors.title = 'Enter a name of 3–70 characters.'
  else if (isDuplicateTitle(draft.title, existingTitles)) errors.title = 'A recipe with this name already exists. Choose a different name.'
  if (!categories.some(c => c === draft.category)) errors.category = 'Select a category.'
  if (draft.description.trim().length < 15 || draft.description.trim().length > 280) errors.description = 'Describe the recipe in 15–280 characters.'
  if (!integerIn(draft.minutes, 1, 600)) errors.minutes = 'Enter a whole number from 1 to 600.'
  if (!integerIn(draft.servings, 1, 30)) errors.servings = 'Enter a whole number from 1 to 30.'
  if (lines(draft.ingredients).length < 2) errors.ingredients = 'Add at least two ingredients on separate lines.'
  if (lines(draft.steps).length < 2) errors.steps = 'Add at least two instructions on separate lines.'
  return errors
}
export function toDraft(recipe: Recipe): RecipeDraft {
  return { ...recipe, minutes: String(recipe.minutes), servings: String(recipe.servings),
    ingredients: recipe.ingredients.join('\n'), steps: recipe.steps.join('\n') }
}
export function toInput(draft: RecipeDraft): RecipeInput {
  if (!draft.category || Object.keys(validateRecipe(draft)).length) throw new Error('Correct the fields before submitting.')
  return { title: draft.title.trim(), category: draft.category, description: draft.description.trim(),
    minutes: Number(draft.minutes), servings: Number(draft.servings),
    ingredients: lines(draft.ingredients), steps: lines(draft.steps) }
}
