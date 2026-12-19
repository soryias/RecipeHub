import { create } from 'zustand'
import type { Recipe, RecipeInput } from '../types/recipe'
import * as service from '../services/recipeService'

type Status = 'idle' | 'loading' | 'success' | 'error'
interface RecipeState {
  recipes: Recipe[]
  status: Status
  error: string
  canRestore: boolean
  saving: boolean
  load: () => Promise<void>
  reset: () => Promise<void>
  add: (input: RecipeInput) => Promise<void>
  update: (id: string, input: RecipeInput) => Promise<void>
  remove: (id: string) => Promise<void>
}

function message(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

export const useRecipeStore = create<RecipeState>((set, get) => {
  async function change(operation: (current: Recipe[]) => Promise<Recipe[]>) {
    if (get().saving || get().status !== 'success') throw new Error('Please wait for the collection to finish loading.')
    set({ saving: true })
    try {
      const recipes = await operation(get().recipes)
      set({ recipes })
    } finally {
      set({ saving: false })
    }
  }
  return {
    recipes: [], status: 'idle', error: '', canRestore: false, saving: false,
    load: async () => {
      if (get().status === 'loading' || get().status === 'success') return
      set({ status: 'loading', error: '' })
      try {
        set({ recipes: await service.fetchRecipes(), status: 'success', canRestore: false })
      } catch (error) {
        set({ status: 'error', error: message(error), canRestore: error instanceof service.SavedRecipeDataError })
      }
    },
    reset: async () => {
      if (get().status === 'loading' || get().saving) return
      set({ status: 'loading', error: '' })
      try {
        set({ recipes: await service.resetRecipes(), status: 'success', canRestore: false })
      } catch (error) {
        set({ status: 'error', error: message(error) })
      }
    },
    add: input => change(recipes => service.createRecipe(recipes, input)),
    update: (id, input) => change(recipes => service.updateRecipe(recipes, id, input)),
    remove: id => change(recipes => service.deleteRecipe(recipes, id)),
  }
})
