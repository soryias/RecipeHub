export interface Session {
  username: string
  token: string
  expiresAt: number
}

export const DEMO_USER = 'demo@recipehub.test'
export const DEMO_PASSWORD = 'recipe123'
export const SESSION_MS = 30 * 60 * 1000

export async function signIn(email: string, password: string): Promise<Session> {
  await new Promise<void>(resolve => setTimeout(resolve, 250))
  if (email.trim().toLowerCase() !== DEMO_USER || password !== DEMO_PASSWORD) {
    throw new Error('Use the demo email and password displayed on this page.')
  }
  // This is only a fake token, not an actual JWT or server-issued credential.
  return { username: 'Demo cook', token: crypto.randomUUID(), expiresAt: Date.now() + SESSION_MS }
}
