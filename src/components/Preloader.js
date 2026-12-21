'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import styles from './Preloader.module.css'

const PROGRESS_DURATION = 350 // ms
const FADE_DURATION = 350 // ms — total 700ms, under the 800ms cap

export default function Preloader() {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')

  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Skip loading state for admin routes
    if (isAdmin) return

    // Check if we've already shown the preloader in this session
    const hasVisited = sessionStorage.getItem('hasVisited')
    if (hasVisited) {
      setLoading(false)
      return
    }

    // Skip entirely for users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLoading(false)
      return
    }

    // Brief simulated loading progress
    let start = 0
    const interval = 20
    const step = 100 / (PROGRESS_DURATION / interval)
    let fadeTimer = null

    const timer = setInterval(() => {
      start += step
      if (start >= 100) {
        setProgress(100)
        clearInterval(timer)
        fadeTimer = setTimeout(() => {
          setLoading(false)
          sessionStorage.setItem('hasVisited', 'true')
        }, FADE_DURATION)
      } else {
        setProgress(Math.floor(start))
      }
    }, interval)

    return () => {
      clearInterval(timer)
      if (fadeTimer) clearTimeout(fadeTimer)
    }
  }, [isAdmin])

  // Skip rendering completely for admin routes (both server and client)
  if (isAdmin || !loading) return null

  return (
    <div className={`${styles.preloader} ${progress === 100 ? styles.fadeOut : ''}`}>
      <div className={styles.logoWrap}>
        <Image src="/kr-logo.svg" alt="KR" width={80} height={80} className={styles.logo} />
      </div>
      
      <div className={styles.bottomText}>
        KAREEM REZK &mdash; PORTFOLIO
      </div>
    </div>
  )
}
