'use client'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { dictionaries } from '../lib/dictionaries'
import ThemeToggle from './ThemeToggle'
import styles from './Navbar.module.css'

const FALLBACK_DESTINATIONS = {
  0: '/',
  1: '/work',
  2: '/#about',
  3: '/#contact',
}

export default function Navbar({ goTo, current, destinations = FALLBACK_DESTINATIONS }) {
  const { lang, toggleLanguage } = useLanguage()
  const dict = dictionaries[lang]
  const [menuOpen, setMenuOpen] = useState(false)

  const hrefFor = (index) => destinations[index] || FALLBACK_DESTINATIONS[index] || '/'

  const handleNavClick = (e, index) => {
    setMenuOpen(false)
    if (typeof goTo === 'function') {
      e.preventDefault()
      goTo(index)
    }
  }

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const mobileItems = [
    { index: 0, label: dict.portfolio.navHome },
    { index: 1, label: dict.portfolio.navWork },
    { index: 2, label: dict.portfolio.navAbout },
    { index: 3, label: dict.portfolio.navContact },
  ]

  return (
    <nav className={`${styles.nav} ${current === 1 ? styles.solidNav : ''}`}>
      <a
        className={styles.logo}
        href={hrefFor(0)}
        onClick={(e) => handleNavClick(e, 0)}
        aria-label={dict.nav.name}
      >
        <img src="/kr-logo.svg" alt="" className={styles.logoImg} />
      </a>
      <div className={styles.right}>
        <ul className={styles.links}>
          {current > 0 && (
            <li>
              <a
                href={hrefFor(0)}
                onClick={(e) => handleNavClick(e, 0)}
                className={current === 0 ? styles.active : ''}
              >
                {dict.portfolio.navHome}
              </a>
            </li>
          )}
          {[
            { label: dict.portfolio.navWork, i: 1 },
            { label: dict.portfolio.navAbout, i: 2 },
            { label: dict.portfolio.navContact, i: 3 }
          ].map(({ label, i }) => (
            <li key={i}>
              <a
                href={hrefFor(i)}
                onClick={(e) => handleNavClick(e, i)}
                className={current === i ? styles.active : ''}
              >
                {label}
              </a>
            </li>
          ))}
          {/* 
          <li>
            <a
              href="/pricing"
              className={current === -1 ? styles.active : ''}
            >
              {dict.portfolio.navPricing || 'Pricing'}
            </a>
          </li>
          */}
        </ul>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.langBtn}
            onClick={toggleLanguage}
            aria-label={dict.portfolio.langToggle}
            style={{ padding: '6px 12px', background: 'var(--gold)', color: '#000', borderRadius: '4px', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'inherit', fontSize: '13px' }}
          >
            {dict.portfolio.langToggle}
          </button>
          <ThemeToggle />
          <button
            type="button"
            className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="work-mobile-menu"
            aria-label={dict.home.menu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="work-mobile-menu" className={styles.mobileMenu} aria-label={dict.home.menu}>
          {mobileItems.map((item) => (
            <a
              key={item.index}
              href={hrefFor(item.index)}
              onClick={(e) => handleNavClick(e, item.index)}
              className={current === item.index ? styles.activeLink : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </nav>
  )
}
