import { categories, type Recipe, type RecipeInput } from '../types/recipe'
import { isDuplicateTitle } from '../utils/validation'

const DATA_URL = `${import.meta.env.BASE_URL}data/recipes.json`
const STORAGE_KEY = 'recipehub-recipes-v1'

// Runtime validation matters because fetched JSON is not automatically type-safe.
function isRecipe(value: unknown): value is Recipe {
  if (typeof value !== 'object' || value === null) return false
  const r = value as Record<string, unknown>
  const stringArray = (v: unknown): v is string[] =>
    Array.isArray(v) && v.length > 0 && v.every(s => typeof s === 'string' && s.trim() !== '')
  return typeof r.id === 'string' && r.id.trim() !== '' &&
    typeof r.title === 'string' && r.title.trim() !== '' &&
    categories.some(c => c === r.category) &&
    typeof r.description === 'string' &&
    typeof r.minutes === 'number' && Number.isInteger(r.minutes) && r.minutes > 0 &&
    typeof r.servings === 'number' && Number.isInteger(r.servings) && r.servings > 0 &&
    stringArray(r.ingredients) && stringArray(r.steps)
}

function parseRecipes(value: unknown): Recipe[] {
  if (!Array.isArray(value) || !value.every(isRecipe)) {
    throw new Error('Recipe data is not in the expected format.')
  }
  if (new Set(value.map(recipe => recipe.id)).size !== value.length) {
    throw new Error('Recipe data contains duplicate IDs.')
  }
  return value
}

// Only unreadable saved data needs a destructive recovery option.
export class SavedRecipeDataError extends Error {
  constructor() {
    super('Saved recipes could not be read. You can restore the original collection if retrying does not help.')
    this.name = 'SavedRecipeDataError'
  }
}

async function fetchOriginalRecipes(errorMessage: string): Promise<Recipe[]> {
  let response: Response
  try {
    response = await fetch(DATA_URL)
  } catch {
    throw new Error(errorMessage)
  }
  if (!response.ok) throw new Error(errorMessage)
  return parseRecipes(await response.json())
}

export async function fetchRecipes(): Promise<Recipe[]> {
  // Fetch the supplied JSON, then use the locally saved collection if it exists.
  const seed = await fetchOriginalRecipes('Could not load recipes. Check your connection and try again.')
  let saved: string | null
  try {
    saved = localStorage.getItem(STORAGE_KEY)
  } catch {
    throw new Error('Recipe storage is unavailable. Check your browser settings and try again.')
  }
  if (saved === null) return seed
  try {
    return parseRecipes(JSON.parse(saved))
  } catch {
    throw new SavedRecipeDataError()
  }
}

function persist(recipes: Recipe[]): Recipe[] {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes))
    return recipes
  } catch {
    throw new Error('Changes could not be saved on this device. Check your browser storage.')
  }
}

const pause = () => new Promise<void>(resolve => setTimeout(resolve, 180))

export async function createRecipe(recipes: Recipe[], input: RecipeInput): Promise<Recipe[]> {
  await pause()
  if (isDuplicateTitle(input.title, recipes.map(r => r.title))) {
    throw new Error('A recipe with this name already exists. Choose a different name.')
  }
  return persist([...recipes, { ...input, id: crypto.randomUUID() }])
}

export async function updateRecipe(recipes: Recipe[], id: string, input: RecipeInput): Promise<Recipe[]> {
  await pause()
  if (!recipes.some(r => r.id === id)) throw new Error('This recipe no longer exists.')
  if (isDuplicateTitle(input.title, recipes.filter(r => r.id !== id).map(r => r.title))) {
    throw new Error('A recipe with this name already exists. Choose a different name.')
  }
  return persist(recipes.map(r => r.id === id ? { ...input, id } : r))
}

export async function deleteRecipe(recipes: Recipe[], id: string): Promise<Recipe[]> {
  await pause()
  if (!recipes.some(r => r.id === id)) throw new Error('This recipe no longer exists.')
  return persist(recipes.filter(r => r.id !== id))
}

export async function resetRecipes(): Promise<Recipe[]> {
  // Do not remove the saved data until the original collection is available and valid.
  const recipes = await fetchOriginalRecipes('Could not restore the original recipes. Check your connection and try again.')
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    throw new Error('Could not restore the collection. Check your browser storage and try again.')
  }
  return recipes
}
