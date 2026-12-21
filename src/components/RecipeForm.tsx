import { useState, type FormEvent } from 'react'
import { categories, type Recipe, type RecipeDraft, type RecipeInput } from '../types/recipe'
import { blankDraft, toDraft, toInput, validateRecipe } from '../utils/validation'
import { Field } from './Field'
import { Button } from './Button'
import { Link } from 'react-router-dom'
type TextField = 'title' | 'description' | 'minutes' | 'servings' | 'ingredients' | 'steps'
interface Props { initial?: Recipe; existingTitles?: readonly string[]; onSave: (input: RecipeInput) => Promise<void>; saving: boolean }
export function RecipeForm({ initial, existingTitles = [], onSave, saving }: Props) {
  const [draft, setDraft] = useState<RecipeDraft>(() => initial ? toDraft(initial) : blankDraft)
  const [touched, setTouched] = useState<string[]>([])
  const [serverError, setServerError] = useState('')
  const errors = validateRecipe(draft, existingTitles)
  const invalid = Object.keys(errors).length > 0
  function change(field: TextField, value: string) {
    setDraft(old => ({ ...old, [field]: value }))
    setServerError('')
  }
  
  function changeCategory(value: RecipeDraft['category']) {
    setDraft(old => ({ ...old, category: value }))
    setServerError('')
  }
  const visibleError = (field: keyof RecipeDraft) => touched.includes(field) ? errors[field] : undefined
  function attributes(field: keyof RecipeDraft) {
    return { id: field, onBlur: () => setTouched(old => old.includes(field) ? old : [...old, field]),
      'aria-invalid': Boolean(visibleError(field)), 'aria-describedby': [
        ['ingredients', 'steps'].includes(field) ? `${field}-hint` : '',
        visibleError(field) ? `${field}-error` : '',
      ].filter(Boolean).join(' ') || undefined }
  }
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (invalid || saving) return
    try { setServerError(''); await onSave(toInput(draft)) }
    catch (error) { setServerError(error instanceof Error ? error.message : 'Unable to save recipe.') }
  }
  return <form className="form-card" onSubmit={submit} noValidate>
    <div className="form-grid">
      <Field id="title" label="Recipe name" error={visibleError('title')}>
        <input {...attributes('title')} value={draft.title} onChange={e => change('title', e.target.value)} required maxLength={70} placeholder="e.g. Lemon pasta" />
      </Field>
      <Field id="category" label="Category" error={visibleError('category')}>
      <select {...attributes('category')} value={draft.category} onChange={e => changeCategory(e.target.value as RecipeDraft['category'])} required>
          <option value="">Choose a category</option>{categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </Field>
    </div>
    <Field id="description" label="Short description" error={visibleError('description')}>
      <textarea {...attributes('description')} rows={3} value={draft.description} onChange={e => change('description', e.target.value)} required maxLength={280} />
    </Field>
    <div className="form-grid">
      <Field id="minutes" label="Time (minutes)" error={visibleError('minutes')}>
        <input {...attributes('minutes')} type="number" min="1" max="600" value={draft.minutes} onChange={e => change('minutes', e.target.value)} required />
      </Field>
      <Field id="servings" label="Servings" error={visibleError('servings')}>
        <input {...attributes('servings')} type="number" min="1" max="30" value={draft.servings} onChange={e => change('servings', e.target.value)} required />
      </Field>
    </div>
    <Field id="ingredients" label="Ingredients" hint="One ingredient per line; include at least two." error={visibleError('ingredients')}>
      <textarea {...attributes('ingredients')} rows={5} value={draft.ingredients} onChange={e => change('ingredients', e.target.value)} required />
    </Field>
    <Field id="steps" label="Instructions" hint="One step per line; include at least two." error={visibleError('steps')}>
      <textarea {...attributes('steps')} rows={5} value={draft.steps} onChange={e => change('steps', e.target.value)} required />
    </Field>
    {serverError && <p className="error-banner" role="alert">{serverError}</p>}
    <p className="form-note" aria-live="polite">{invalid ? 'Complete all fields and correct any errors to enable saving.' : 'All fields are valid.'}</p>
    <div className="actions"><Button type="submit" disabled={saving || invalid}>{saving ? 'Saving…' : initial ? 'Save changes' : 'Add recipe'}</Button><Link className="button button--secondary" to="/dashboard">Cancel</Link></div>
  </form>
}
