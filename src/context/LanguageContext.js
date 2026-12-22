'use client'
import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

function detectBrowserLanguage() {
  const languages =
    Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || '']
  return languages.some(
    (language) => typeof language === 'string' && language.toLowerCase().startsWith('ar')
  )
    ? 'ar'
    : 'en'
}

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem('language')
    if (saved === 'ar' || saved === 'en') return saved
  } catch {}
  return detectBrowserLanguage()
}

export function LanguageProvider({ children }) {
  // Always initialize with 'en' to guarantee matching SSR HTML during hydration
  // The layout will set dir="ltr" and lang="en" in HTML initially
  const [lang, setLang] = useState('en')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Safely retrieve saved choice or detect browser language after mount
    setLang(getInitialLanguage())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
    document.body.classList.toggle('rtl-layout', lang === 'ar')
    localStorage.setItem('language', lang)
  }, [lang, ready])

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'))
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
