import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useRecipeStore } from './store/recipeStore'
import { Layout } from './components/Layout'
import { RequireAuth } from './components/RequireAuth'
import { HomePage } from './pages/HomePage'
import { RecipesPage } from './pages/RecipesPage'
import { FavouritesPage } from './pages/FavouritesPage'
import { RecipeDetailsPage } from './pages/RecipeDetailsPage'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { RecipeEditorPage } from './pages/RecipeEditorPage'
import { NotFoundPage } from './pages/NotFoundPage'
export default function App() {
  const load = useRecipeStore(s => s.load)
  useEffect(() => { void load() }, [load])
  return <Routes><Route element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="recipes" element={<RecipesPage />} />
    <Route path="favourites" element={<FavouritesPage />} />
    <Route path="recipes/:id" element={<RecipeDetailsPage />} />
    <Route path="login" element={<LoginPage />} />
    <Route element={<RequireAuth />}>
      <Route path="dashboard" element={<DashboardPage />} />
      <Route path="recipes/new" element={<RecipeEditorPage />} />
      <Route path="recipes/:id/edit" element={<RecipeEditorPage editing />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes>
}
