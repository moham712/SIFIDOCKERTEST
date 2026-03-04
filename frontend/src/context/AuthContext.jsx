import { createContext, useState, useContext } from 'react'

// Create the context
const AuthContext = createContext(null)

// Provider component - wraps the app and provides auth state
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // Login function
  const login = async (email, password) => {
    setIsLoading(true)
    setError(null)
    try {
      // TODO: Call backend API here
      // const response = await fetch('http://localhost:8000/api/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password })
      // })
      // const data = await response.json()
      // setUser(data.user)
      
      console.log('Login attempt:', email, password)
      // Temporary: just set a mock user
      setUser({ email, id: 1, name: 'User' })
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  // Logout function
  const logout = () => {
    setUser(null)
    setError(null)
  }

  // Check if user is logged in
  const isAuthenticated = !!user

  return (
    <AuthContext.Provider value={{ user, isLoading, error, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to access auth context from anywhere
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export default AuthContext
