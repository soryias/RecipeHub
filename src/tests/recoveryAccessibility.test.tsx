import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { CollectionState } from '../components/CollectionState'
import { Layout } from '../components/Layout'
import { useRecipeStore } from '../store/recipeStore'
import { useAuthStore } from '../store/authStore'
import { useFavouriteStore } from '../store/favouriteStore'
import type { Recipe } from '../types/recipe'

const recipe: Recipe = {
  id: 'soup', title: 'Carrot Soup', category: 'Lunch',
  description: 'A simple vegetable soup.', minutes: 20, servings: 2,
  ingredients: ['Carrots', 'Water'], steps: ['Chop carrots', 'Cook'],
}
const storageKey = 'recipehub-recipes-v1'
const successResponse = () => ({ ok: true, json: async () => [recipe] })
const future = { v7_startTransition: true, v7_relativeSplatPath: true }

beforeEach(() => {
  useRecipeStore.setState({ recipes: [], status: 'idle', saving: false, error: '', canRestore: false })
  useAuthStore.setState({ session: null })
  useFavouriteStore.setState({ storageError: '' })
})

function renderCollection() {
  return render(<CollectionState>{<p>Collection ready</p>}</CollectionState>)
}

describe('safe collection recovery', () => {
  it('announces loading and offers retry after a network error without offering a reset', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockRejectedValueOnce(new Error('Network failure')).mockResolvedValue(successResponse())
    vi.stubGlobal('fetch', fetchMock)
    renderCollection()
    expect(screen.getByRole('status')).toHaveTextContent('Loading recipes')
    await act(async () => { await useRecipeStore.getState().load() })
    expect(screen.getByRole('alert')).toHaveTextContent('Check your connection')
    expect(screen.queryByRole('button', { name: 'Restore original recipes' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('Collection ready')).toBeInTheDocument()
    expect(useRecipeStore.getState().recipes).toEqual([recipe])
  })

  it('requires confirmation before removing corrupted saved data', async () => {
    const user = userEvent.setup()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(successResponse()))
    const confirm = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true)
    vi.stubGlobal('confirm', confirm)
    localStorage.setItem(storageKey, 'invalid JSON')
    await useRecipeStore.getState().load()
    renderCollection()
    expect(screen.getByRole('alert')).toHaveTextContent('Saved recipes could not be read')
    await user.click(screen.getByRole('button', { name: 'Restore original recipes' }))
    expect(confirm).toHaveBeenCalled()
    expect(localStorage.getItem(storageKey)).toBe('invalid JSON')
    await user.click(screen.getByRole('button', { name: 'Restore original recipes' }))
    expect(await screen.findByText('Collection ready')).toBeInTheDocument()
    expect(localStorage.getItem(storageKey)).toBeNull()
    expect(useRecipeStore.getState().recipes).toEqual([recipe])
  })

  it('keeps saved data when restoring fails and allows another restoration attempt', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(successResponse()).mockRejectedValueOnce(new Error('Offline')))
    localStorage.setItem(storageKey, 'invalid JSON')
    await useRecipeStore.getState().load()
    await useRecipeStore.getState().reset()
    expect(localStorage.getItem(storageKey)).toBe('invalid JSON')
    renderCollection()
    expect(screen.getByRole('alert')).toHaveTextContent('Could not restore')
    expect(screen.getByRole('button', { name: 'Restore original recipes' })).toBeEnabled()
  })
})

describe('keyboard navigation', () => {
  it('makes the skip link the first tab stop and moves focus to the main content', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter future={future}><Routes><Route element={<Layout />}><Route index element={<h1>Home</h1>} /></Route></Routes></MemoryRouter>)
    await user.tab()
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('moves focus to the main content after opening a new route', async () => {
    const user = userEvent.setup()
    vi.stubGlobal('scrollTo', vi.fn())
    render(<MemoryRouter future={future}><Routes><Route element={<Layout />}><Route index element={<h1>Home</h1>} /><Route path="recipes" element={<h1>All recipes</h1>} /></Route></Routes></MemoryRouter>)
    await user.click(screen.getByRole('link', { name: 'Recipes' }))
    expect(screen.getByRole('heading', { name: 'All recipes' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveFocus()
  })
})
