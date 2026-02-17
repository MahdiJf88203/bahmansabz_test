import { create } from 'zustand'
import type { AuthUser } from '../types/auth.types'
import { ROUTES } from '../utils/constants'

interface AuthState {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  login: (params: { user: AuthUser; token: string }) => void
  logout: () => void
  hydrateFromStorage: () => void
}

const STORAGE_KEY = 'dummyboard.auth'

interface StoredAuth {
  token: string
  user: AuthUser
}

function isStoredAuth(value: unknown): value is StoredAuth {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return typeof record.token === 'string' && typeof record.user === 'object' && record.user !== null
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: ({ user, token }) => {
    const stored: StoredAuth = { user, token }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored))
    set({ user, token, isAuthenticated: true })
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY)
    set({ user: null, token: null, isAuthenticated: false })
    // Best-effort redirect; the router will also protect routes.
    if (window.location.pathname !== ROUTES.login) window.location.assign(ROUTES.login)
  },

  hydrateFromStorage: () => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return

    try {
      const parsed: unknown = JSON.parse(raw)
      if (!isStoredAuth(parsed)) return
      set({ user: parsed.user, token: parsed.token, isAuthenticated: true })
    } catch {
      // If storage is corrupt, clear it.
      localStorage.removeItem(STORAGE_KEY)
    }
  },
}))


