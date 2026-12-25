'use client'
import { createContext, useContext, useState, useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'

const ThemeContext = createContext()

function applyThemeClass(theme) {
  document.body.classList.toggle('light', theme === 'light')
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('theme', theme)
}

export function ThemeProvider({ children }) {
  // Always initialize with 'dark' to guarantee matching SSR HTML during hydration
  const [theme, setTheme] = useState('dark')
  const [ready, setReady] = useState(false)
  const activeTransitionRef = useRef(null)

  useEffect(() => {
    // Safely retrieve theme from localStorage after mount
    const savedTheme = localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
    setTheme(savedTheme)
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    applyThemeClass(theme)
  }, [theme, ready])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    const canAnimate =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!canAnimate) {
      setTheme(next)
      return
    }

    const root = document.documentElement
    let transition
    try {
      transition = document.startViewTransition(() => {
        root.classList.add('theme-transitioning')
        applyThemeClass(next)
        flushSync(() => setTheme(next))
      })
    } catch {
      root.classList.remove('theme-transitioning')
      applyThemeClass(next)
      setTheme(next)
      return
    }

    activeTransitionRef.current = transition
    const finish = () => {
      if (activeTransitionRef.current === transition) {
        activeTransitionRef.current = null
        root.classList.remove('theme-transitioning')
      }
    }
    transition.finished.then(finish, finish)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
