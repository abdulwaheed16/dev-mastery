import { create } from "zustand"
import { persist } from "zustand/middleware"
import { useProgressStore } from "./progress-store"

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  joinedAt: Date
  subscription: "free" | "pro" | "premium"
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
}

// Mock authentication - in real app, this would connect to your backend
const mockUsers = [
  {
    id: "1",
    email: "demo@reactmastery.com",
    password: "demo123",
    name: "Demo User",
    avatar: "/diverse-user-avatars.png",
    joinedAt: new Date("2024-01-01"),
    subscription: "pro" as const,
  },
]

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const user = mockUsers.find((u) => u.email === email && u.password === password)

        if (user) {
          const { password: _, ...userWithoutPassword } = user
          set({
            user: userWithoutPassword,
            isAuthenticated: true,
            isLoading: false,
          })

          const { initializeProgress, userProgress } = useProgressStore.getState()
          if (!userProgress || userProgress.userId !== user.id) {
            initializeProgress(user.id, user.name, user.email)
          }

          return true
        }

        set({ isLoading: false })
        return false
      },

      register: async (email: string, password: string, name: string) => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const existingUser = mockUsers.find((u) => u.email === email)
        if (existingUser) {
          set({ isLoading: false })
          return false
        }

        const newUser = {
          id: Date.now().toString(),
          email,
          name,
          avatar: "/placeholder.svg?key=dg1kv",
          joinedAt: new Date(),
          subscription: "free" as const,
        }

        mockUsers.push({ ...newUser, password })
        set({
          user: newUser,
          isAuthenticated: true,
          isLoading: false,
        })

        const { initializeProgress } = useProgressStore.getState()
        initializeProgress(newUser.id, newUser.name, newUser.email)

        return true
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
        useProgressStore.getState().setUserProgress(null)
      },

      updateProfile: (updates: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({ user: { ...user, ...updates } })
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
