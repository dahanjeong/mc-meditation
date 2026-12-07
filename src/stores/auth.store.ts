import { create } from "zustand"
import { signIn, signOut } from "next-auth/react"

export interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean

  // Actions
  login: () => Promise<void>
  logout: () => Promise<void>
  setUser: (user: User | null) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async () => {
    set({ isLoading: true })
    try {
      await signIn("google", { callbackUrl: "/" })
    } catch (error) {
      console.error("Login error:", error)
    } finally {
      set({ isLoading: false })
    }
  },

  logout: async () => {
    try {
      await signOut({ callbackUrl: "/" })
      set({ user: null, isAuthenticated: false })
    } catch (error) {
      console.error("Logout error:", error)
    }
  },

  setUser: (user) => {
    set({
      user,
      isAuthenticated: !!user,
    })
  },
}))
