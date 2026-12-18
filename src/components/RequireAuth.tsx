import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
export function RequireAuth() {
  const session = useAuthStore(s => s.session)
  const location = useLocation()
  if (!session || session.expiresAt <= Date.now()) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
