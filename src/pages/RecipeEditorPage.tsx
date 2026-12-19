import { Link, useNavigate, useParams } from 'react-router-dom'
import { CollectionState } from '../components/CollectionState'
import { PageHeading } from '../components/PageHeading'
import { RecipeForm } from '../components/RecipeForm'
import { StatusPanel } from '../components/StatusPanel'
import { useRecipeStore } from '../store/recipeStore'
import type { RecipeInput } from '../types/recipe'
interface Props { editing?: boolean }
export function RecipeEditorPage({ editing = false }: Props) {
  const { id } = useParams()
  const { recipes, add, update, saving } = useRecipeStore()
  const recipe = editing ? recipes.find(r => r.id === id) : undefined
  const otherTitles = recipes.filter(r => r.id !== recipe?.id).map(r => r.title)
  const navigate = useNavigate()
  async function save(input: RecipeInput) {
    if (editing && id) await update(id, input)
    else await add(input)
    navigate('/dashboard', { replace: true, state: { message: editing ? 'Recipe updated successfully.' : 'Recipe added successfully.' } })
  }
  return <div className="editor"><PageHeading title={editing ? 'Edit recipe' : 'Add a recipe'} description={editing ? 'Update the recipe details below.' : 'Share a dish you love with your collection.'} />
    <CollectionState>{editing && !recipe ? <StatusPanel kind="empty" title="Recipe not found" message="Return to your collection."><Link className="button button--primary" to="/dashboard">My collection</Link></StatusPanel> : <RecipeForm key={recipe?.id ?? 'new'} initial={recipe} existingTitles={otherTitles} onSave={save} saving={saving} />}</CollectionState>
  </div>
}
