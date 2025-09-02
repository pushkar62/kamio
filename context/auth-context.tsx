"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"

export interface User {
  id: string
  name: string
  email: string
}

interface AuthContextValue {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function getInitialUser(): User | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem("auth:user:v1")
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(getInitialUser)

  useEffect(() => {
    try {
      if (user) window.localStorage.setItem("auth:user:v1", JSON.stringify(user))
      else window.localStorage.removeItem("auth:user:v1")
    } catch {
      // ignore
    }
  }, [user])

  const login: AuthContextValue["login"] = async (email, _password) => {
    // Mock: accept any credentials
    const name = email.split("@")[0]
    setUser({ id: crypto.randomUUID(), name, email })
  }

  const register: AuthContextValue["register"] = async (name, email, _password) => {
    setUser({ id: crypto.randomUUID(), name, email })
  }

  const logout = () => setUser(null)

  const value = useMemo<AuthContextValue>(() => ({ user, login, register, logout }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
