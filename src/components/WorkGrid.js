'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './WorkGrid.module.css'
import { useLanguage } from '../context/LanguageContext'
import { dictionaries } from '../lib/dictionaries'

/* ─── helpers ───────────────────────────────────────────── */
function getCategoryClass(tag) {
  const t = (tag || '').toLowerCase()
  if (t.includes('branding')) return styles.catBranding
  if (t.includes('web')) return styles.catWebDesign
  if (t.includes('marketing') || t.includes('digital')) return styles.catMarketing
  return styles.catBranding
}

function pad(n) {
  return String(n).padStart(2, '0')
}

/* ─── scroll-reveal hook ────────────────────────────────── */
function useReveal(scrollRoot) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.revealed)
          obs.disconnect()
        }
      },
      {
        threshold: 0.05,
        rootMargin: '50px',
        // Use the scrollable content div as root when inside the slider
        root: scrollRoot?.current ?? null,
      }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [scrollRoot])
  return ref
}

/* ─── sub-components ─────────────────────────────────────── */
function RevealCard({ children, delay = 0, scrollRoot }) {
  const ref = useReveal(scrollRoot)
  return (
    <div ref={ref} className={styles.revealCard} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}


function FeaturedCard({ project, scrollRoot, compact = false }) {
  const { lang } = useLanguage()
  const dict = dictionaries[lang]
  const title = lang === 'ar' && project.title_ar?.trim() ? project.title_ar : project.title
  const desc = lang === 'ar' && project.description_ar?.trim() ? project.description_ar : project.description

  return (
    <RevealCard delay={0} scrollRoot={scrollRoot}>
      <Link href={`/work/${project.slug}`} className={styles.featuredCard} style={{ gridTemplateColumns: compact ? '5fr 4fr' : undefined }}>
        <div className={styles.featuredImageContainer}>
          {project.cover_image ? (
            <Image src={project.cover_image} alt={title} fill className={styles.featuredImage} />
          ) : (
            <div className={styles.featuredImage} style={{ background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{dict.portfolio.noImage}</div>
          )}
        </div>
        <div className={styles.featuredContent}>
          <div className={styles.featuredBadge}>
            <span className={styles.featuredDot} />
            {dict.portfolio.featuredProject}
          </div>
          <h3 className={styles.featuredTitle}>{title}</h3>
          <p className={styles.featuredDesc}>{desc || dict.portfolio.noDescription}</p>
          <div className={styles.tagsWrap}>
            {(project.skills || []).map((skill, idx) => (
              <span key={idx} className={styles.skillTag}>{skill}</span>
            ))}
          </div>
          <div className={styles.readMore}>
            {dict.portfolio.viewCaseStudy} <span className={styles.arrow} style={{ transform: lang === 'ar' ? 'rotate(180deg)' : 'none', display: 'inline-block' }}>→</span>
          </div>
        </div>
      </Link>
    </RevealCard>
  )
}


function ProjectCard({ project, index, scrollRoot }) {
  const { lang } = useLanguage()
  const dict = dictionaries[lang]
  const title = lang === 'ar' && project.title_ar?.trim() ? project.title_ar : project.title
  const desc = lang === 'ar' && project.description_ar?.trim() ? project.description_ar : project.description
  const mainTag = (project.tags && project.tags.length > 0) ? project.tags[0] : dict.portfolio.projectFallback
  return (
    <RevealCard delay={(index % 3) * 150} scrollRoot={scrollRoot}>
      <Link href={`/work/${project.slug}`} className={styles.card}>
        <div className={styles.imageContainer}>
          {project.cover_image ? (
            <Image src={project.cover_image} alt={title} fill className={styles.image} />
          ) : (
            <div className={styles.image} style={{ background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{dict.portfolio.noImage}</div>
          )}
        </div>
        <div className={styles.cardContent}>
          <span className={`${styles.category} ${getCategoryClass(mainTag)}`}>{mainTag}</span>
          <h3 className={styles.cardTitle}>{title}</h3>
          <p className={styles.cardDesc}>{desc || dict.portfolio.noDescription}</p>
          <div className={styles.tagsWrap}>
            {(project.skills || []).map((skill, idx) => (
              <span key={idx} className={styles.skillTag}>{skill}</span>
            ))}
          </div>
          <div className={styles.readMore}>
            {dict.portfolio.readInsight} <span className={styles.arrow} style={{ transform: lang === 'ar' ? 'rotate(180deg)' : 'none', display: 'inline-block' }}>→</span>
          </div>
        </div>
      </Link>
    </RevealCard>
  )
}

/* ─── main export ────────────────────────────────────────── */

/**
 * WorkGrid — reusable in both Home Slider and /work page.
 * compact=true → hides search, uses compact featured layout, 3-col grid
 */
export default function WorkGrid({ projects = [], scrollRoot, compact = false }) {
  const tagSet = new Set()
  projects.forEach(p => {
    if (p.tags && Array.isArray(p.tags)) {
      p.tags.forEach(t => tagSet.add(t.trim()))
    }
  })
  const CATEGORIES = ['All', ...Array.from(tagSet).sort()]

  const { lang } = useLanguage()
  const dict = dictionaries[lang]

  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = projects
    .filter((p) => {
      const pTitle = lang === 'ar' && p.title_ar?.trim() ? p.title_ar : p.title
      const matchCat =
        activeFilter === 'All' ||
        (p.tags || []).some((t) => t.toLowerCase() === activeFilter.toLowerCase())
      const matchSearch =
        search === '' || pTitle.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
    .sort((a, b) => a.order_index - b.order_index)

  const counts = CATEGORIES.slice(1).reduce((acc, cat) => {
    acc[cat] = projects.filter((p) =>
      (p.tags || []).some((t) => t.toLowerCase() === cat.toLowerCase())
    ).length
    return acc
  }, {})

  // The featured slot belongs to the project marked featured=true,
  // falling back to the first project when none is marked.
  const featured = filtered.find((p) => p.featured) || filtered[0]
  const rest = filtered.filter((p) => p !== featured)
  const ordered = featured ? [featured, ...rest] : []

  return (
    <>
      {/* Stats Bar — hidden in compact/slider mode and when there are no projects */}
      {!compact && projects.length > 0 && (
        <div className={styles.statsBar}>
          <span className={styles.statItem}><strong>{projects.length}</strong> {dict.portfolio.projectsCount}</span>
          {Object.entries(counts).map(([cat, count]) => (
            <span key={cat} className={styles.statItem}><strong>{count}</strong> {cat}</span>
          ))}
        </div>
      )}

      {/* Filter Strip */}
      {projects.length > 0 && (
        <div className={`${styles.filterStrip} ${compact ? styles.filterStripCompact : ''}`}>
          <div className={styles.filterPills}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`${styles.filterPill} ${activeFilter === cat ? styles.filterPillActive : ''}`}
              >
                {cat === 'All' ? dict.portfolio.all : cat}
                {cat !== 'All' && counts[cat] != null && (
                  <span className={styles.pillCount}>{counts[cat]}</span>
                )}
              </button>
            ))}
          </div>
          {/* Search hidden in compact (slider) mode */}
          {!compact && (
            <div className={styles.searchWrap}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.45 }}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder={dict.portfolio.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
            </div>
          )}
        </div>
      )}

      {/* Grid */}
      {projects.length === 0 ? (
        <div className={styles.emptyState}>{dict.portfolio.noProjects}</div>
      ) : filtered.length === 0 ? (
        <div className={styles.emptyState}>{dict.portfolio.noResults}</div>
      ) : compact ? (
        /* Compact (slider): flat 3-column grid, no featured layout */
        <div className={styles.regularGrid3}>
          {ordered.map((project, i) => (
            <ProjectCard key={project.id || project.slug || i} project={project} index={i} scrollRoot={scrollRoot} />
          ))}
        </div>
      ) : (
        <div className={styles.gridContainer}>
          {featured && (
            <div className={compact ? styles.featuredCompactWrap : ''}>
              <FeaturedCard project={featured} scrollRoot={scrollRoot} compact={compact} />
            </div>
          )}
          {rest.length > 0 && (
            <div className={styles.masonryGrid}>
              {rest.map((project, i) => (
                <ProjectCard key={project.id || project.slug || i} project={project} index={i} scrollRoot={scrollRoot} />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}
