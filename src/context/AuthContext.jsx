import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem('bc_token')
    const storedUser = localStorage.getItem('bc_user')
    if (storedToken && storedUser) {
      try {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem('bc_token')
        localStorage.removeItem('bc_user')
      }
    }
    setLoading(false)
  }, [])

  const login = (authResponse) => {
    const userData = {
      id: authResponse.userId,
      email: authResponse.email,
      fullName: authResponse.fullName,
      role: authResponse.role,
    }
    setToken(authResponse.token)
    setUser(userData)
    localStorage.setItem('bc_token', authResponse.token)
    localStorage.setItem('bc_user', JSON.stringify(userData))
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('bc_token')
    localStorage.removeItem('bc_user')
  }

  const isAdmin = () => user?.role === 'ROLE_ADMIN'
  const isDonor = () => user?.role === 'ROLE_DONOR' || user?.role === 'ROLE_ADMIN'
  const isAuthenticated = () => !!token

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isAdmin, isDonor, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
