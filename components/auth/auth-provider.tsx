"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter, usePathname } from "next/navigation"

interface User {
  id: string
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

const PUBLIC_ROUTES = ["/login", "/register"]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("eduassist_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    // Redirect logic based on auth state
    if (!isLoading) {
      if (!user && !PUBLIC_ROUTES.includes(pathname)) {
        router.push("/login")
      } else if (user && PUBLIC_ROUTES.includes(pathname)) {
        router.push("/")
      }
    }
  }, [user, isLoading, pathname, router])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock validation
    if (!email || !password) {
      setIsLoading(false)
      return { success: false, error: "Email and password are required" }
    }

    if (password.length < 6) {
      setIsLoading(false)
      return { success: false, error: "Invalid credentials" }
    }

    // Mock successful login
    const mockUser: User = {
      id: "user_" + Math.random().toString(36).substr(2, 9),
      name: email
        .split("@")[0]
        .replace(/[._]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      email: email,
    }

    localStorage.setItem("eduassist_user", JSON.stringify(mockUser))
    setUser(mockUser)
    setIsLoading(false)
    router.push("/")
    return { success: true }
  }

  const register = async (
    name: string,
    email: string,
    password: string,
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock validation
    if (!name || !email || !password) {
      setIsLoading(false)
      return { success: false, error: "All fields are required" }
    }

    if (password.length < 6) {
      setIsLoading(false)
      return { success: false, error: "Password must be at least 6 characters" }
    }

    if (!email.includes("@")) {
      setIsLoading(false)
      return { success: false, error: "Please enter a valid email" }
    }

    // Mock successful registration
    const mockUser: User = {
      id: "user_" + Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
    }

    localStorage.setItem("eduassist_user", JSON.stringify(mockUser))
    setUser(mockUser)
    setIsLoading(false)
    router.push("/")
    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem("eduassist_user")
    setUser(null)
    router.push("/login")
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}
