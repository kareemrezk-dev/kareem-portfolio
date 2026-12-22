'use client'
import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  // Always initialize with 'dark' to guarantee matching SSR HTML during hydration
  const [theme, setTheme] = useState('dark')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Safely retrieve theme from localStorage after mount
    const savedTheme = localStorage.getItem('theme') || 'dark'
    setTheme(savedTheme === 'light' ? 'light' : 'dark')
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    document.body.classList.toggle('light', theme === 'light')
    localStorage.setItem('theme', theme)
  }, [theme, ready])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
