import { create } from 'zustand'
import { signIn, type Session } from '../services/authService'

interface AuthState {
  session: Session | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

// In-memory state intentionally avoids writing tokens to localStorage.
export const useAuthStore = create<AuthState>(set => ({
  session: null,
  login: async (email, password) => set({ session: await signIn(email, password) }),
  logout: () => set({ session: null }),
}))
