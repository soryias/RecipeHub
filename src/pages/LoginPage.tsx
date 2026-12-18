import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Field } from '../components/Field'
import { Button } from '../components/Button'
import { PageHeading } from '../components/PageHeading'
import { useAuthStore } from '../store/authStore'
import { DEMO_USER, DEMO_PASSWORD } from '../services/authService'
interface LoginState { from?: string; expired?: boolean }
export function LoginPage() {
  const login = useAuthStore(s => s.login)
  const session = useAuthStore(s => s.session)
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as LoginState | null
  const destination = state?.from?.startsWith('/') && !state.from.startsWith('//') ? state.from : '/dashboard'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  const validPassword = password.length >= 6
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!validEmail || !validPassword || busy) return
    setBusy(true); setError('')
    try { await login(email, password); navigate(destination, { replace: true }) }
    catch (err) { setError(err instanceof Error ? err.message : 'Login failed.') }
    finally { setBusy(false) }
  }
  if (session && session.expiresAt > Date.now()) return <Navigate to={destination} replace />
  return <div className="narrow">
    <PageHeading title="Welcome to RecipeHub" description="Log in to manage your personal collection." />
    {state?.expired && <p className="error-banner" role="status">Your demo session expired. Please log in again.</p>}
    <div className="demo-box"><strong>Demo account</strong><span>Email: {DEMO_USER}</span><span>Password: {DEMO_PASSWORD}</span><small>These are fictional credentials. Do not enter a real password.</small><Button variant="secondary" onClick={() => { setEmail(DEMO_USER); setPassword(DEMO_PASSWORD); setError('') }}>Fill demo details</Button></div>
    <form className="form-card" onSubmit={submit} noValidate>
      <Field id="email" label="Email address" error={emailTouched && !validEmail ? 'Enter a valid email address.' : undefined}>
        <input id="email" type="email" autoComplete="off" value={email} onChange={e => { setEmail(e.target.value); setError('') }} onBlur={() => setEmailTouched(true)} aria-invalid={emailTouched && !validEmail} aria-describedby={emailTouched && !validEmail ? 'email-error' : undefined} required />
      </Field>
      <Field id="password" label="Demo password" error={passwordTouched && !validPassword ? 'Enter at least six characters.' : undefined}>
        <input id="password" type="password" autoComplete="off" value={password} onChange={e => { setPassword(e.target.value); setError('') }} onBlur={() => setPasswordTouched(true)} aria-invalid={passwordTouched && !validPassword} aria-describedby={passwordTouched && !validPassword ? 'password-error' : undefined} required />
      </Field>
      {error && <p className="error-banner" role="alert">{error}</p>}
      <Button type="submit" disabled={!validEmail || !validPassword || busy}>{busy ? 'Logging in…' : 'Log in'}</Button>
      <p className="form-note">Demo sessions expire after 30 minutes or when you refresh.</p>
    </form>
  </div>
}
