import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useFavouriteStore } from '../store/favouriteStore'
import { Button } from './Button'
export function Layout() {
  const session = useAuthStore(s => s.session)
  const logout = useAuthStore(s => s.logout)
  const storageError = useFavouriteStore(s => s.storageError)
  const navigate = useNavigate()
  const location = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(location.pathname)
  useEffect(() => {
    // Leave initial focus alone so keyboard users reach the skip link first.
    if (previousPath.current === location.pathname) return
    previousPath.current = location.pathname
    main.current?.focus()
    window.scrollTo(0, 0)
  }, [location.pathname])
  useEffect(() => {
    if (!session) return
    const timer = window.setTimeout(() => {
      logout(); navigate('/login', { replace: true, state: { expired: true } })
    }, Math.max(0, session.expiresAt - Date.now()))
    return () => window.clearTimeout(timer)
  }, [session, logout, navigate])
  return <>
    <a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); main.current?.focus() }}>Skip to content</a>
    <header className="site-header"><div className="shell header-inner">
      <Link to="/" className="brand"><span aria-hidden="true" className="brand-mark">✳</span> RecipeHub</Link>
      <nav aria-label="Main navigation">
        <NavLink end to="/">Home</NavLink><NavLink to="/recipes">Recipes</NavLink>
        <NavLink to="/favourites">Favourites</NavLink>
        <NavLink to="/dashboard">My collection</NavLink>
        {session ? <Button variant="secondary" onClick={() => { logout(); navigate('/login', { replace: true }) }}>Log out</Button> : <NavLink to="/login" className="nav-login">Log in</NavLink>}
      </nav>
    </div></header>
    <main id="main-content" tabIndex={-1} className="shell main" ref={main}>
      {storageError && <p className="error-banner" role="status">{storageError}</p>}
      <Outlet />
    </main>
    <footer className="site-footer"><div className="shell footer-inner"><span>RecipeHub · A personal recipe collection</span><span>Demo project · Recipes are saved in this browser.</span></div></footer>
  </>
}
