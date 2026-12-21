'use client'
import styles from './Hud.module.css'
import { useLanguage } from '../context/LanguageContext'
import { dictionaries } from '../lib/dictionaries'

export default function Hud({ current, total, goTo }) {
  const { lang } = useLanguage()
  const dict = dictionaries[lang]
  const labels = [
    dict.portfolio.heroLabel,
    dict.portfolio.navWork,
    dict.portfolio.navAbout,
    dict.portfolio.navContact,
  ]

  return (
    <div className={styles.hud}>
      <button
        className={styles.arrow}
        onClick={() => goTo(current - 1)}
        disabled={current === 0}
        aria-label={dict.portfolio.prev}
      >
        <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <div className={styles.dots}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className={`${styles.dot} ${i === current ? styles.active : ''}`} />
        ))}
      </div>
      <button
        className={styles.arrow}
        onClick={() => goTo(current + 1)}
        disabled={current === total - 1}
        aria-label={dict.portfolio.next}
      >
        <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
      <span className={styles.label}>{labels[current]}</span>
    </div>
  )
}
