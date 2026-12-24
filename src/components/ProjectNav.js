'use client'

import Link from 'next/link'
import { useLanguage } from '../context/LanguageContext'
import { dictionaries } from '../lib/dictionaries'
import ThemeToggle from './ThemeToggle'
import styles from '../app/work/[slug]/project.module.css'

export default function ProjectNav() {
  const { lang, toggleLanguage } = useLanguage()
  const dict = dictionaries[lang]

  return (
    <nav className={styles.nav}>
      <Link href="/#projects" className={styles.backBtn}>
        <svg className={styles.backArrow} viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        {dict.portfolio.backToWork}
      </Link>

      <div className={styles.navActions}>
        <button
          type="button"
          className={styles.langBtn}
          onClick={toggleLanguage}
          aria-label={dict.portfolio.langToggle}
        >
          {dict.portfolio.langToggle}
        </button>
        <ThemeToggle className={styles.themeSlot} />
      </div>
    </nav>
  )
}
