import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PageHeading } from '../components/PageHeading'
import { CollectionState } from '../components/CollectionState'
import { StatusPanel } from '../components/StatusPanel'
import { Button } from '../components/Button'
import { DeleteConfirmation } from '../components/DeleteConfirmation'
import { useRecipeStore } from '../store/recipeStore'
import type { Recipe } from '../types/recipe'
export function DashboardPage() {
  const { recipes, remove, saving } = useRecipeStore()
  const [selected, setSelected] = useState<Recipe | null>(null)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')
  const location = useLocation()
  const incoming = (location.state as { message?: string } | null)?.message
  async function confirm() {
    if (!selected) return
    try { setError(''); await remove(selected.id); setFeedback(`${selected.title} was deleted.`); setSelected(null) }
    catch (err) { setError(err instanceof Error ? err.message : 'Unable to delete recipe.') }
  }
  return <>
    <PageHeading title="My collection" description="Add new dishes or update the recipes saved in this browser." action={<Link className="button button--primary" to="/recipes/new">+ Add recipe</Link>} />
    {(feedback || incoming) && <p className="success-banner" role="status">{feedback || incoming}</p>}
    <CollectionState>{recipes.length === 0 ? <StatusPanel kind="empty" title="No recipes yet" message="Start by adding one of your own."><Link className="button button--primary" to="/recipes/new">Add recipe</Link></StatusPanel> :
      <div className="collection-list">{recipes.map(recipe => <article key={recipe.id} className="collection-row">
        <div className={`collection-icon category-${recipe.category.toLowerCase()}`} aria-hidden="true">✳</div>
        <div className="collection-info"><h2><Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link></h2><p>{recipe.category} · {recipe.minutes} min · {recipe.servings} servings</p></div>
        <div className="actions"><Link className="button button--secondary" aria-label={`Edit ${recipe.title}`} to={`/recipes/${recipe.id}/edit`}>Edit</Link><Button variant="danger" aria-label={`Delete ${recipe.title}`} disabled={saving} onClick={() => { setSelected(recipe); setError('') }}>Delete</Button></div>
      </article>)}</div>}
    </CollectionState>
    {selected && <DeleteConfirmation title={selected.title} busy={saving} error={error} onCancel={() => setSelected(null)} onConfirm={() => void confirm()} />}
  </>
}
