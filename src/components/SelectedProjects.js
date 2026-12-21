'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '../context/LanguageContext'
import { dictionaries } from '../lib/dictionaries'
import styles from './SelectedProjects.module.css'

const MAX_OTHERS = 4

function localizedTitle(project, lang) {
  return lang === 'ar' && project.title_ar?.trim() ? project.title_ar : project.title
}

function localizedDescription(project, lang) {
  return lang === 'ar' && project.description_ar?.trim() ? project.description_ar : project.description
}

function Reveal({ children, delay = 0, root, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.08,
        rootMargin: '40px',
        root: root?.current ?? null,
      }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [root])

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${shown ? styles.revealed : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function SelectedProjects({ projects = [], scrollRoot }) {
  const { lang } = useLanguage()
  const dict = dictionaries[lang]

  const sorted = [...projects].sort(
    (a, b) => (a.order_index ?? 0) - (b.order_index ?? 0)
  )
  // Same logic as WorkGrid: featured=true first, otherwise the first project.
  const featured = sorted.find((p) => p.featured) || sorted[0] || null
  const rest = sorted.filter((p) => p !== featured).slice(0, MAX_OTHERS)

  return (
    <div className={styles.wrap}>
      <header className={styles.head}>
        <div className={styles.headingGroup}>
          <span className={styles.eyebrow}>{dict.portfolio.selectedWork}</span>
          <h2 className={styles.title}>{dict.home.projectsTitle}</h2>
          <p className={styles.sub}>{dict.home.projectsSub}</p>
        </div>
        <Link href="/work" className={styles.viewAll}>
          {dict.home.viewAllProjects}
          <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </header>

      {!featured ? (
        <p className={styles.empty}>{dict.portfolio.noProjects}</p>
      ) : (
        <>
          <Reveal root={scrollRoot}>
            <FeaturedProject project={featured} dict={dict} lang={lang} />
          </Reveal>

          {rest.length > 0 && (
            <div className={styles.grid}>
              {rest.map((project, i) => (
                <Reveal
                  key={project.id || project.slug || i}
                  root={scrollRoot}
                  delay={(i % 3) * 100}
                >
                  <ProjectCard project={project} dict={dict} lang={lang} />
                </Reveal>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

function FeaturedProject({ project, dict, lang }) {
  const title = localizedTitle(project, lang)
  const desc = localizedDescription(project, lang)
  const skills = Array.isArray(project.skills) ? project.skills : []

  return (
    <Link href={`/work/${project.slug}`} className={styles.featured}>
      <div className={styles.featuredMedia}>
        {project.cover_image ? (
          <Image
            src={project.cover_image}
            alt={title}
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className={styles.image}
          />
        ) : (
          <div className={styles.noImage}>{dict.portfolio.noImage}</div>
        )}
      </div>

      <div className={styles.featuredBody}>
        <span className={styles.featuredBadge}>
          <span className={styles.featuredDot} aria-hidden="true" />
          {dict.portfolio.featuredProject}
        </span>
        <h3 className={styles.featuredTitle}>{title}</h3>
        <p className={styles.featuredDesc}>{desc || dict.portfolio.noDescription}</p>
        {skills.length > 0 && (
          <div className={styles.tagsWrap}>
            {skills.map((skill, idx) => (
              <span key={`${skill}-${idx}`} className={styles.skillTag}>{skill}</span>
            ))}
          </div>
        )}
        <span className={styles.readMore}>
          {dict.portfolio.viewCaseStudy}
          <span className={styles.arrow} aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  )
}

function ProjectCard({ project, dict, lang }) {
  const title = localizedTitle(project, lang)
  const desc = localizedDescription(project, lang)
  const skills = Array.isArray(project.skills) ? project.skills : []
  const mainTag = project.tags && project.tags.length > 0 ? project.tags[0] : dict.portfolio.projectFallback

  return (
    <Link href={`/work/${project.slug}`} className={styles.card}>
      <div className={styles.cardMedia}>
        {project.cover_image ? (
          <Image
            src={project.cover_image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={styles.image}
          />
        ) : (
          <div className={styles.noImage}>{dict.portfolio.noImage}</div>
        )}
      </div>

      <div className={styles.cardBody}>
        <span className={styles.category}>{mainTag}</span>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDesc}>{desc || dict.portfolio.noDescription}</p>
        {skills.length > 0 && (
          <div className={styles.tagsWrap}>
            {skills.map((skill, idx) => (
              <span key={`${skill}-${idx}`} className={styles.skillTag}>{skill}</span>
            ))}
          </div>
        )}
        <span className={styles.readMore}>
          {dict.portfolio.readInsight}
          <span className={styles.arrow} aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  )
}
