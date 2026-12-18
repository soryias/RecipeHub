import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { RecipeCard } from '../components/RecipeCard'
import { RecipeForm } from '../components/RecipeForm'
import { RequireAuth } from '../components/RequireAuth'
import { LoginPage } from '../pages/LoginPage'
import { RecipesPage } from '../pages/RecipesPage'
import { useAuthStore } from '../store/authStore'
import { useRecipeStore } from '../store/recipeStore'
import type { Recipe } from '../types/recipe'
const recipe: Recipe = { id: 'pasta', title: 'Tomato Pasta', category: 'Dinner', description: 'Pasta with a simple tomato sauce.', minutes: 25, servings: 2, ingredients: ['Pasta','Tomatoes'], steps: ['Boil pasta','Add sauce'] }
const future = { v7_startTransition: true, v7_relativeSplatPath: true }
beforeEach(() => {
  useAuthStore.setState({ session: null })
  useRecipeStore.setState({ recipes: [recipe], status: 'success', saving: false, error: '' })
})
describe('recipe and authentication UI', () => {
  it('renders a dynamic detail link', () => {
    render(<MemoryRouter future={future}><RecipeCard recipe={recipe}/></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'View recipe: Tomato Pasta' })).toHaveAttribute('href','/recipes/pasta')
  })
  it('disables the blank form and shows a field-level error after blur', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter future={future}><RecipeForm onSave={vi.fn()} saving={false}/></MemoryRouter>)
    expect(screen.getByRole('button', { name: 'Add recipe' })).toBeDisabled()
    await user.click(screen.getByLabelText('Recipe name'))
    await user.tab()
    expect(screen.getByText('Enter a name of 3–70 characters.')).toBeInTheDocument()
  })
  it('pre-populates the edit form and submits changed values', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn().mockResolvedValue(undefined)
    render(<MemoryRouter future={future}><RecipeForm initial={recipe} onSave={onSave} saving={false}/></MemoryRouter>)
    const title = screen.getByLabelText('Recipe name')
    expect(title).toHaveValue('Tomato Pasta')
    await user.clear(title); await user.type(title, 'Fresh Pasta')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ title: 'Fresh Pasta', minutes: 25 }))
  })
  it('filters recipes and displays the empty state', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter future={future}><RecipesPage/></MemoryRouter>)
    expect(screen.getByText('1 recipe found')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Search recipes'), 'unknown')
    expect(screen.getByText('No recipes found')).toBeInTheDocument()
    await user.click(within(screen.getByRole('status')).getByRole('button', { name:'Clear filters' }))
    expect(screen.getByText('1 recipe found')).toBeInTheDocument()
  })
  it('redirects a logged-out visitor from a protected route to login', () => {
    render(<MemoryRouter future={future} initialEntries={['/dashboard']}><Routes><Route path="/login" element={<h1>Login required</h1>} /><Route element={<RequireAuth/>}><Route path="/dashboard" element={<h1>Private dashboard</h1>}/></Route></Routes></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Login required' })).toBeInTheDocument()
  })
  it('logs in with fictional credentials and navigates to the dashboard', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter future={future} initialEntries={['/login']}><Routes><Route path="/login" element={<LoginPage/>}/><Route path="/dashboard" element={<h1>Dashboard reached</h1>}/></Routes></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: 'Fill demo details' }))
    await user.click(screen.getByRole('button', { name: 'Log in' }))
    expect(await screen.findByRole('heading', { name: 'Dashboard reached' })).toBeInTheDocument()
    expect(useAuthStore.getState().session?.token).toBeTruthy()
    useAuthStore.getState().logout()
    expect(useAuthStore.getState().session).toBeNull()
  })
})
