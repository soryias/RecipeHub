import { Link } from 'react-router-dom'
import { RecipeGrid } from '../components/RecipeGrid'
import { CollectionState } from '../components/CollectionState'
import { StatusPanel } from '../components/StatusPanel'
import { useRecipeStore } from '../store/recipeStore'
export function HomePage() {
  const recipes = useRecipeStore(s => s.recipes)
  return <>
    <section className="hero">
      <div><h1>Good food starts with a recipe.</h1>
      <p className="hero-description">Discover dishes for every occasion, organise favourites and bring your own ideas to the table.</p>
      <div className="actions"><Link className="button button--primary" to="/recipes">Explore recipes</Link><Link className="button button--hero" to="/dashboard">My collection</Link></div></div>
      <div className="hero-art" aria-hidden="true"><div className="plate"><div className="plate-inner"><span>✿</span><span>✳</span><span>✦</span></div></div><span className="hero-sprig">❧</span><span className="hero-spark">✴</span></div>
    </section>
    <section className="section">
      <div className="section-heading"><div><h2>Explore the collection</h2><p>Something delicious for your next meal.</p></div><Link to="/recipes" className="text-link">View all recipes →</Link></div>
      <CollectionState>{recipes.length ? <RecipeGrid recipes={recipes.slice(0, 3)} /> : <StatusPanel kind="empty" title="The collection is empty" message="Log in to add a recipe." />}</CollectionState>
    </section>
    <section className="home-note"><h2>Make it yours.</h2><p>Log in with the demo account to add, edit and delete recipes. Changes stay in this browser.</p><Link className="text-link" to="/login">Try the demo account →</Link></section>
  </>
}
