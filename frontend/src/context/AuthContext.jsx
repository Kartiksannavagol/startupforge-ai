import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sf_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const login = (userData) => {
    const profile = {
      name:   userData.name  || userData.email.split('@')[0],
      email:  userData.email,
      plan:   'Growth',
      avatar: userData.name ? userData.name.charAt(0).toUpperCase() : userData.email.charAt(0).toUpperCase(),
      loginAt: Date.now(),
    }
    setUser(profile)
    localStorage.setItem('sf_user', JSON.stringify(profile))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('sf_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
