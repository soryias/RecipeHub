export const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'] as const
export type Category = typeof categories[number]

export interface Recipe {
  id: string
  title: string
  category: Category
  description: string
  minutes: number
  servings: number
  ingredients: string[]
  steps: string[]
}

export interface RecipeDraft {
  title: string
  category: Category | ''
  description: string
  minutes: string
  servings: string
  ingredients: string
  steps: string
}
export interface FieldErrors {
  title?: string
  category?: string
  description?: string
  minutes?: string
  servings?: string
  ingredients?: string
  steps?: string
}

export interface RecipeInput {
  title: string
  category: Category
  description: string
  minutes: number
  servings: number
  ingredients: string[]
  steps: string[]
}