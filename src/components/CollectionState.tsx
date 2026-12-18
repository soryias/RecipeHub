import type { ReactNode } from 'react'
import { useRecipeStore } from '../store/recipeStore'
import { StatusPanel } from './StatusPanel'
import { Button } from './Button'
interface Props { children: ReactNode }
export function CollectionState({ children }: Props) {
  const { status, error, load, reset } = useRecipeStore()
  if (status === 'idle' || status === 'loading') return <StatusPanel kind="loading" title="Loading recipes…" />
  if (status === 'error') return <StatusPanel kind="error" title="Unable to load the collection" message={error} onRetry={() => void load()}>
    <Button variant="secondary" onClick={() => { if (window.confirm('Restore the original recipes? Saved edits will be removed.')) void reset() }}>Restore original recipes</Button>
  </StatusPanel>
  return <>{children}</>
}
