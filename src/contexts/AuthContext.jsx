import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getCurrentUser, login as loginUser, logout as logoutUser, signup as signupUser } from '../features/authentication/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    getCurrentUser().then((currentUser) => {
      if (active) {
        setUser(currentUser)
        setLoading(false)
      }
    })
    return () => { active = false }
  }, [])

  const login = async (email, password) => {
    const currentUser = await loginUser(email, password)
    setUser(currentUser)
    return currentUser
  }
  const signup = async (data) => {
    const currentUser = await signupUser(data)
    setUser(currentUser)
    return currentUser
  }
  const logout = () => { logoutUser(); setUser(null) }
  const refresh = async () => setUser(await getCurrentUser())
  const value = useMemo(() => ({ user, loading, login, signup, logout, refresh }), [user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }
