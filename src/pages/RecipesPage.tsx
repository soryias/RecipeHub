import { useMemo, useState } from 'react'
import { PageHeading } from '../components/PageHeading'
import { RecipeGrid } from '../components/RecipeGrid'
import { StatusPanel } from '../components/StatusPanel'
import { CollectionState } from '../components/CollectionState'
import { Button } from '../components/Button'
import { Field } from '../components/Field'
import { categories } from '../types/recipe'
import { useRecipeStore } from '../store/recipeStore'
type Sort = 'default' | 'name' | 'time'
export function RecipesPage() {
  const recipes = useRecipeStore(s => s.recipes)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState<Sort>('default')
  const [page, setPage] = useState(1)
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    const results = recipes.filter(r => (category === 'all' || r.category === category) &&
      [r.title, r.description, ...r.ingredients].some(value => value.toLowerCase().includes(query)))
    if (sort === 'name') results.sort((a,b) => a.title.localeCompare(b.title))
    if (sort === 'time') results.sort((a,b) => a.minutes - b.minutes)
    return results
  }, [recipes, search, category, sort])
  const pageCount = Math.max(1, Math.ceil(filtered.length / 6))
  const currentPage = Math.min(page, pageCount)
  function clear() { setSearch(''); setCategory('all'); setSort('default'); setPage(1) }
  return <>
    <PageHeading title="All recipes" description="Find your next meal by name, ingredient or category." />
    <CollectionState>
      <div className="filters">
        <Field id="search" label="Search recipes"><input id="search" type="search" value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} placeholder="Try tomato or pasta" /></Field>
        <Field id="filter-category" label="Category"><select id="filter-category" value={category} onChange={e => { setCategory(e.target.value); setPage(1) }}><option value="all">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select></Field>
        <Field id="sort" label="Sort by"><select id="sort" value={sort} onChange={e => { setSort(e.target.value as Sort); setPage(1) }}><option value="default">Collection order</option><option value="name">Name A–Z</option><option value="time">Cooking time</option></select></Field>
        <Button variant="secondary" onClick={clear}>Clear filters</Button>
      </div>
      <p className="results" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'recipe' : 'recipes'} found</p>
      {filtered.length === 0 ? <StatusPanel kind="empty" title="No recipes found" message="Try another search or category."><Button onClick={clear}>Clear filters</Button></StatusPanel> : <>
        <RecipeGrid recipes={filtered.slice((currentPage-1)*6,currentPage*6)} />
        {pageCount > 1 && <nav className="pagination" aria-label="Recipe pages"><Button variant="secondary" disabled={currentPage === 1} onClick={() => setPage(currentPage-1)}>Previous</Button><span aria-live="polite">Page {currentPage} of {pageCount}</span><Button variant="secondary" disabled={currentPage === pageCount} onClick={() => setPage(currentPage+1)}>Next</Button></nav>}
      </>}
    </CollectionState>
  </>
}
