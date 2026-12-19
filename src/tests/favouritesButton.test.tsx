import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FavouriteButton } from '../components/FavouriteButton'
import { useFavouriteStore } from '../store/favouriteStore'

beforeEach(() => {
  useFavouriteStore.setState({ favouriteIds: [] })
})

describe('favourite button', () => {
  it('toggles the saved recipe ID and pressed state', async () => {
    const user = userEvent.setup()
    render(<FavouriteButton recipeId="pasta" recipeTitle="Tomato Pasta" />)
    const button = screen.getByRole('button', { name: 'Favourite Tomato Pasta' })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(useFavouriteStore.getState().favouriteIds).toEqual(['pasta'])
    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(useFavouriteStore.getState().favouriteIds).toEqual([])
  })
  it('synchronises two buttons for the same recipe through Zustand', async () => {
    const user = userEvent.setup()
    render(<>
      <FavouriteButton recipeId="pasta" recipeTitle="Tomato Pasta" />
      <FavouriteButton recipeId="pasta" recipeTitle="Tomato Pasta" showLabel />
    </>)
    const buttons = screen.getAllByRole('button', { name: 'Favourite Tomato Pasta' })
    await user.click(buttons[0])
    expect(buttons[1]).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Remove favourite')).toBeInTheDocument()
  })
  it('supports toggling with the keyboard', async () => {
    const user = userEvent.setup()
    render(<FavouriteButton recipeId="pasta" recipeTitle="Tomato Pasta" />)
    await user.tab()
    expect(screen.getByRole('button')).toHaveFocus()
    await user.keyboard(' ')
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })
})
