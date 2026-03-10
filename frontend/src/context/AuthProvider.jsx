import { useState } from 'react'
import AuthContext from './AuthContext'
import { api } from '../api'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user')
      if (!saved || saved === 'undefined') return null
      return JSON.parse(saved)
    } catch {
      return null
    }
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = async (email, password) => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await api.post('/login/', { username: email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      setUser(res.data.user)
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed.'
      setError(msg)
      throw new Error(msg)
    } finally {
      setIsLoading(false)
    }
  }

  // ← Updated to send FormData with profile picture
  const register = async (username, email, password, profilePic = null) => {
    setIsLoading(true)
    setError(null)
    try {
      const data = new FormData()
      data.append('username', username)
      data.append('email', email)
      data.append('password', password)
      if (profilePic) data.append('profile_picture', profilePic)

      const res = await api.post('/register/', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      setUser(res.data.user)
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.'
      setError(msg)
      throw new Error(msg)
    } finally {
      setIsLoading(false)
    }
  }

  const googleLogin = async (accessToken) => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await api.post('/google-login/', { token: accessToken })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      setUser(res.data.user)
      return { isNew: res.data.is_new }
    } catch (err) {
      const msg = err.response?.data?.message || 'Google login failed.'
      setError(msg)
      throw new Error(msg)
    } finally {
      setIsLoading(false)
    }
  }

  const updateProfile = async (profileData) => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await api.put('/update-profile/', profileData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      localStorage.setItem('user', JSON.stringify(res.data.user))
      setUser(res.data.user)
    } catch (err) {
      const msg = err.response?.data?.message || 'Profile update failed.'
      setError(msg)
      throw new Error(msg)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    setError(null)
  }

  return (
    <AuthContext.Provider value={{
      user, isLoading, error,
      login, register, googleLogin, updateProfile, logout,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  )
}