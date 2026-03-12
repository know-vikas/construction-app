import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [darkMode, setDarkMode] = useState(false)

  const login = (email, password) => {
    if (email === 'test@test.com' && password === '123456') {
      setUser({ email, name: 'Site Manager' })
      return { success: true }
    }
    return { success: false, message: 'Invalid email or password. Try test@test.com / 123456' }
  }

  const logout = () => setUser(null)

  const toggleDark = () => {
    setDarkMode(prev => {
      if (!prev) document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      return !prev
    })
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, darkMode, toggleDark }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
