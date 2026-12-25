'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { dictionaries } from '../lib/dictionaries'
import SelectedProjects from './SelectedProjects'
import ThemeToggle from './ThemeToggle'
import styles from './HomePage.module.css'

const WHATSAPP_URL = 'https://wa.me/201009471451'
const EMAIL = 'kareem.rezk.we@gmail.com'
const CV_HREF = '/Kareem-Rezk-CV.pdf'
const SECTION_IDS = ['hero', 'projects', 'services', 'about', 'contact']

const SKILLS = [
  'Next.js',
  'React',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'Supabase',
  'HTML',
  'CSS',
  'Responsive Design',
  'UI/UX Design',
  'Meta Ads',
]

const TOOLS = [
  'VS Code',
  'Git',
  'GitHub',
  'Vercel',
  'Photoshop',
  'Illustrator',
  'Antigravity',
  'OpenCode',
  'ChatGPT',
  'Claude',
  'Gemini',
]

const SOCIALS = [
  {
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kareem-rezk-8866a83b8/',
    umamiEvent: 'linkedin-click',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
  },
  {
    title: 'GitHub',
    href: 'https://github.com/kareemrezk-dev',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>,
  },
  {
    title: 'Behance',
    href: 'https://www.behance.net/kareemrezk7',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.2.577 1.87 1.637 1.87.501 0 .923-.19 1.17-.59l2.95.149zm-5.009-5.555c-.093-.5-.464-1.426-1.617-1.426-.966 0-1.496.578-1.678 1.426h3.295z"/><path d="M6.67 12.5c.828 0 1.33-.614 1.33-1.5s-.502-1.5-1.33-1.5H4v3h2.67zm.66 2H4v3.5h3.33c.924 0 1.67-.784 1.67-1.75S8.254 14.5 7.33 14.5z"/></svg>,
  },
  {
    title: 'X',
    href: 'https://x.com/KareemRezk72',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  },
  {
    title: 'Instagram',
    href: 'https://www.instagram.com/kareem.rezk.72/',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
  },
  {
    title: 'Telegram',
    href: 'https://t.me/Kareem_Rezk72',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>,
  },
]

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.icon}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function ArrowDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.icon}>
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.icon}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

export default function HomePage({ projects = [] }) {
  const { theme } = useTheme()
  const { lang, toggleLanguage } = useLanguage()
  const dict = dictionaries[lang]

  const scrollRef = useRef(null)
  const sectionRefs = useRef({})
  const portraitRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('hero')

  const setSectionRef = (id) => (el) => {
    sectionRefs.current[id] = el
  }

  const scrollTo = useCallback((id) => {
    const el = sectionRefs.current[id]
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollTo(id)
  }

  // Scroll to the section referenced by the URL hash on initial load.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!SECTION_IDS.includes(hash)) return
    const frame = requestAnimationFrame(() => {
      const el = sectionRefs.current[hash]
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  // Preload and decode the opposite-theme portrait on idle so the theme
  // switch's View Transition never waits on a new image fetch or decode.
  useEffect(() => {
    const el = portraitRef.current
    if (!el) return
    const currentFile = theme === 'light' ? 'kareem-light.png' : 'kareem.png'
    const nextFile = theme === 'light' ? 'kareem.png' : 'kareem-light.png'
    const preload = () => {
      const img = document.createElement('img')
      if (el.sizes) img.sizes = el.sizes
      if (el.srcset) img.srcset = el.srcset.split(currentFile).join(nextFile)
      const currentSrc = el.currentSrc || el.src || ''
      if (currentSrc) img.src = currentSrc.split(currentFile).join(nextFile)
      if (typeof img.decode === 'function') img.decode().catch(() => {})
    }
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(preload, 400)
    return () => clearTimeout(id)
  }, [theme])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const handleScroll = () => {
    const root = scrollRef.current
    if (!root) return
    const probe = root.scrollTop + root.clientHeight * 0.35
    let current = 'hero'
    SECTION_IDS.forEach((id) => {
      const el = sectionRefs.current[id]
      if (el && el.offsetTop <= probe) current = id
    })
    setActive((prev) => (prev === current ? prev : current))
  }

  const navItems = [
    { id: 'projects', label: dict.home.navProjects },
    { id: 'services', label: dict.home.navServices },
    { id: 'about', label: dict.home.navAbout },
    { id: 'contact', label: dict.home.navContact },
  ]

  const nameParts = dict.nav.name.trim().split(/\s+/)
  const firstName = nameParts[0]
  const restName = nameParts.slice(1).join(' ')

  const serviceItems = [
    { title: dict.services.s1_title, desc: dict.services.s1_desc, result: dict.services.s1_result },
    { title: dict.services.s2_title, desc: dict.services.s2_desc, result: dict.services.s2_result },
    { title: dict.services.s3_title, desc: dict.services.s3_desc, result: dict.services.s3_result },
    { title: dict.services.s4_title, desc: dict.services.s4_desc, result: dict.services.s4_result },
  ]

  const contactPoints = [
    dict.contact.p1,
    dict.contact.p2,
    dict.contact.p3,
    dict.contact.p4,
    dict.contact.p5,
  ]

  const proofItems = [
    { value: dict.home.proof1Value, label: dict.home.proof1Label },
    { value: dict.home.proof2Value, label: dict.home.proof2Label },
    { value: dict.home.proof3Value, label: dict.home.proof3Label },
  ]

  const year = new Date().getFullYear()

  return (
    <div className={styles.scrollRoot} ref={scrollRef} onScroll={handleScroll}>
      <header className={styles.nav}>
        <a
          href="#hero"
          className={styles.brand}
          onClick={(e) => handleNavClick(e, 'hero')}
          aria-label={dict.nav.name}
        >
          <img src="/kr-logo.svg" alt="" className={styles.brandLogo} width="26" height="26" />
          <span>{dict.nav.name}</span>
        </a>

        <nav className={styles.links} aria-label={dict.home.menu}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={active === item.id ? styles.activeLink : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.navActions}>
          <button
            type="button"
            className={styles.langBtn}
            onClick={toggleLanguage}
            aria-label={dict.portfolio.langToggle}
          >
            {dict.portfolio.langToggle}
          </button>
          <ThemeToggle />
          <a
            className={styles.navWa}
            href={WHATSAPP_URL}
            data-umami-event="whatsapp-click"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dict.home.whatsappCta}
          >
            <WhatsAppIcon size={15} />
            <span className={styles.navWaText}>{dict.home.whatsapp}</span>
          </a>
          <button
            type="button"
            className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="home-mobile-menu"
            aria-label={dict.home.menu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <nav id="home-mobile-menu" className={styles.mobileMenu} aria-label={dict.home.menu}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={active === item.id ? styles.activeLink : ''}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="hero" className={styles.hero} ref={setSectionRef('hero')}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <h1 className={styles.name}>
                {firstName}
                {restName && (
                  <>
                    {' '}
                    <em>{restName}</em>
                  </>
                )}
              </h1>

              <p className={styles.role}>{dict.home.role}</p>

              <p className={styles.value}>{dict.home.value}</p>

              <div className={styles.ctas}>
                <button type="button" className={styles.btnPrimary} onClick={() => scrollTo('projects')}>
                  {dict.home.seeWork}
                  <ArrowDownIcon />
                </button>
                <a
                  className={styles.btnSecondary}
                  href={WHATSAPP_URL}
                  data-umami-event="whatsapp-click"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  {dict.home.whatsappCta}
                </a>
                <a
                  className={styles.btnSecondary}
                  href={CV_HREF}
                  download="Kareem-Rezk-CV.pdf"
                  data-umami-event="cv-download"
                >
                  {dict.home.downloadCv}
                </a>
              </div>

              <span className={styles.heroMeta}>{dict.portfolio.location}</span>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.portraitGlow} aria-hidden="true" />
              <div className={styles.portraitFrame}>
                <div className={styles.portraitClip}>
                  <Image
                    ref={portraitRef}
                    src={theme === 'light' ? '/kareem-light.png' : '/kareem.png'}
                    alt={dict.nav.name}
                    fill
                    sizes="(max-width: 960px) 80vw, 420px"
                    className={styles.portrait}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROOF STRIP */}
        <section className={styles.proof}>
          <ul className={styles.proofInner}>
            {proofItems.map((item) => (
              <li key={item.label} className={styles.proofItem}>
                <strong className={styles.proofValue} dir="ltr">{item.value}</strong>
                <span className={styles.proofLabel}>{item.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* SELECTED PROJECTS */}
        <section id="projects" className={styles.section} ref={setSectionRef('projects')}>
          <div className={styles.sectionInner}>
            <SelectedProjects projects={projects} scrollRoot={scrollRef} />
          </div>
        </section>

        {/* SERVICES (temporary simple section) */}
        <section id="services" className={`${styles.section} ${styles.sectionAlt}`} ref={setSectionRef('services')}>
          <div className={styles.sectionInner}>
            <header className={styles.sectionHead}>
              <span className={styles.eyebrow}>{dict.services.label}</span>
              <h2 className={styles.sectionTitle}>{dict.services.title}</h2>
              <p className={styles.sectionSub}>{dict.services.sub}</p>
            </header>

            <div className={styles.servicesGrid}>
              {serviceItems.map((service, i) => (
                <article key={service.title} className={styles.serviceCard}>
                  <span className={styles.serviceNum}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.desc}</p>
                  <p className={styles.serviceResult}>{service.result}</p>
                </article>
              ))}
            </div>

            <p className={styles.sectionNote}>{dict.services.micro}</p>
          </div>
        </section>

        {/* OSOUL MALL CASE STUDY */}
        <section id="case-study" className={styles.section} aria-labelledby="case-study-title">
          <div className={styles.sectionInner}>
            <article className={styles.caseCard}>
              <h2 id="case-study-title" className={styles.caseTitle}>{dict.home.caseTitle}</h2>
              <p className={styles.caseBody}>{dict.home.caseBody}</p>
              <div className={styles.caseActions}>
                <a
                  className={styles.btnPrimary}
                  href={WHATSAPP_URL}
                  data-umami-event="whatsapp-click"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  {dict.home.caseCta}
                </a>
                <Link className={styles.btnSecondary} href="/work/osoul-mall">
                  {dict.portfolio.viewCaseStudy}
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* ABOUT (temporary simple section) */}
        <section id="about" className={styles.section} ref={setSectionRef('about')}>
          <div className={styles.sectionInner}>
            <header className={styles.sectionHead}>
              <span className={styles.eyebrow}>{dict.portfolio.aboutTitle}</span>
              <h2 className={styles.sectionTitle}>
                {dict.portfolio.aboutLine1} <em>{dict.portfolio.aboutLine2}</em>
              </h2>
            </header>

            <div className={styles.aboutText}>
              <p>
                {dict.portfolio.aboutP1_1}
                <strong>{dict.nav.name}</strong>
                {dict.portfolio.aboutP1_2}
                <strong>{dict.portfolio.aboutP1_role}</strong>
                {dict.portfolio.aboutP1_3}
              </p>
              <p>{dict.portfolio.aboutP2}</p>
            </div>

            <div className={styles.aboutGroups}>
              <div>
                <h3 className={styles.groupLabel}>{dict.portfolio.aboutSkills}</h3>
                <div className={styles.tags}>
                  {SKILLS.map((skill) => (
                    <span key={skill} className={styles.tag}>{skill}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className={styles.groupLabel}>{dict.portfolio.aboutTools}</h3>
                <div className={styles.tags}>
                  {TOOLS.map((tool) => (
                    <span key={tool} className={styles.tag}>{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT (temporary simple section) */}
        <section id="contact" className={`${styles.section} ${styles.sectionAlt}`} ref={setSectionRef('contact')}>
          <div className={styles.sectionInner}>
            <div className={styles.contactCard}>
              <div className={styles.contactCopy}>
                <span className={styles.eyebrow}>{dict.portfolio.contactTitle}</span>
                <h2 className={styles.contactTitle}>{dict.portfolio.contactReady}</h2>
                <p className={styles.contactDesc}>{dict.contact.desc}</p>

                <ul className={styles.contactList}>
                  {contactPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className={styles.contactActions}>
                  <a
                    className={styles.btnPrimary}
                    href={WHATSAPP_URL}
                    data-umami-event="whatsapp-click"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon />
                    {dict.contact.btn}
                  </a>
                  <a className={styles.emailLink} href={`mailto:${EMAIL}`} data-umami-event="email-click">
                    <MailIcon />
                    {EMAIL}
                  </a>
                  <a
                    className={styles.btnSecondary}
                    href={CV_HREF}
                    download="Kareem-Rezk-CV.pdf"
                    data-umami-event="cv-download"
                  >
                    {dict.home.downloadCv}
                  </a>
                </div>
              </div>

              <aside className={styles.contactSide}>
                <span className={styles.contactLabel}>{dict.home.emailLabel}</span>
                <a className={styles.contactEmail} href={`mailto:${EMAIL}`} data-umami-event="email-click">
                  {EMAIL}
                </a>

                <div className={styles.socials}>
                  {SOCIALS.map((social) => (
                    <a
                      key={social.title}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                      title={social.title}
                      aria-label={social.title}
                      data-umami-event={social.umamiEvent}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>

                <p className={styles.contactMicro}>{dict.contact.micro}</p>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.sectionInner} ${styles.footerTop}`}>
          <div className={styles.footerBrand}>
            <span className={styles.footerName}>{dict.nav.name}</span>
            <span className={styles.footerRole}>{dict.home.role}</span>
          </div>

          <nav className={styles.footerLinks} aria-label={dict.home.menu}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={`${styles.sectionInner} ${styles.footerBottom}`}>
          <span>© {year} {dict.nav.name}</span>
          <button type="button" className={styles.toTop} onClick={() => scrollTo('hero')}>
            {dict.home.backToTop}
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </footer>

      <a
        className={styles.floatingWa}
        href={WHATSAPP_URL}
        data-umami-event="whatsapp-click"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.home.whatsappCta}
      >
        <WhatsAppIcon size={24} />
      </a>
    </div>
  )
}
