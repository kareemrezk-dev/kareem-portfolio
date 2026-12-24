'use client';

import Link from 'next/link';
import ProjectNav from './ProjectNav';
import ProjectGallery from './ProjectGallery';
import ProjectFrame from './ProjectFrame';
import FloatingWhatsApp from './FloatingWhatsApp';
import { useLanguage } from '../context/LanguageContext';
import { dictionaries } from '../lib/dictionaries';
import styles from '../app/work/[slug]/project.module.css';

function parseResults(text) {
  if (!text || typeof text !== 'string') return [];
  return text
    .split('\n')
    .map((line) => {
      const idx = line.indexOf('::');
      if (idx === -1) return null;
      const value = line.slice(0, idx).trim();
      const label = line.slice(idx + 2).trim();
      if (!value || !label) return null;
      return { value, label };
    })
    .filter(Boolean);
}

export default function ProjectDetail({ project, nextProject }) {
  const { lang } = useLanguage();
  const dict = dictionaries[lang];

  if (!project) {
    return (
      <main className={styles.main}>
        <Link href="/#projects" className={styles.backBtn}>
          <svg className={styles.backArrow} viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          {dict.portfolio.back}
        </Link>
        <div className={styles.contentContainer}>
          <p style={{ color: 'var(--text-muted)' }}>{dict.portfolio.projectNotFound}</p>
        </div>
        <FloatingWhatsApp />
      </main>
    );
  }

  const title = lang === 'ar' && project.title_ar?.trim() ? project.title_ar : project.title;
  const description = lang === 'ar' && project.description_ar?.trim() ? project.description_ar : project.description;
  const resultsText = lang === 'ar' && project.results_ar?.trim() ? project.results_ar : project.results;
  const results = parseResults(resultsText);
  const nextTitle =
    nextProject && lang === 'ar' && nextProject.title_ar?.trim()
      ? nextProject.title_ar
      : nextProject?.title;

  return (
    <main className={styles.main}>
      {/* HEADER / NAV */}
      <ProjectNav />

      {/* TYPOGRAPHY HERO */}
      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
      </header>

      {/* RESTRICTED COVER IMAGE */}
      {project.cover_image && (
        <ProjectFrame
          src={project.cover_image}
          alt={`${title} Cover`}
          className={styles.coverWrap}
          imageClassName={styles.coverImg}
          priority
        />
      )}

      {results.length > 0 && (
        <section className={styles.resultsStrip} aria-label={dict.portfolio.projectResults}>
          <h2 className={styles.resultsHeading}>{dict.portfolio.projectResults}</h2>
          <div className={styles.resultsGrid}>
            {results.map((item, i) => (
              <div key={`${item.value}-${i}`} className={styles.resultsItem}>
                <span className={styles.resultsValue}>{item.value}</span>
                <span className={styles.resultsLabel}>{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TWO-COLUMN SPLIT LAYOUT */}
      <div className={`${styles.contentContainer}${results.length > 0 ? ` ${styles.contentAfterResults}` : ''}${nextProject?.slug ? ` ${styles.contentBeforeNext}` : ''}`}>
        {/* STICKY SIDEBAR FOR METADATA */}
        <aside className={styles.sidebar}>
          {project.role && (
            <div className={styles.sidebarSection}>
              <span className={styles.sidebarLabel}>{dict.portfolio.projectRole}</span>
              <span
                className={`${styles.sidebarValue} ${styles.roleText}`}
                style={{ color: project.role_color || 'var(--text-muted)' }}
              >
                {project.role}
              </span>
            </div>
          )}

          {project.year && (
            <div className={styles.sidebarSection}>
              <span className={styles.sidebarLabel}>{dict.portfolio.projectYear}</span>
              <span className={styles.sidebarValue}>{project.year}</span>
            </div>
          )}

          {project.tags && project.tags.length > 0 && (
            <div className={styles.sidebarSection}>
              <span className={styles.sidebarLabel}>{dict.portfolio.projectServices}</span>
              <div className={styles.tags}>
                {project.tags.map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.skills && project.skills.length > 0 && (
            <div className={styles.sidebarSection}>
              <span className={styles.sidebarLabel}>{dict.portfolio.projectSkills}</span>
              <div className={styles.skillTags}>
                {project.skills.map((s) => (
                  <span key={s} className={styles.skillTag}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(project.live_url || project.github_url) && (
            <div className={styles.sidebarSection}>
              <span className={styles.sidebarLabel}>{dict.portfolio.projectLinks}</span>
              <div className={styles.linksList}>
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {dict.portfolio.visitLiveSite}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {dict.portfolio.viewSource}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          )}
        </aside>

        {/* MAIN SCROLLABLE CONTENT (DESC + GALLERY) */}
        <div className={styles.mainDetails}>
          {description && (
            <div className={styles.desc}>
              {description
                .split('\n')
                .map((para, i) =>
                  para ? <p key={i}>{para}</p> : <br key={i} />,
                )}
            </div>
          )}

          <ProjectGallery 
            images={project.gallery_images} 
            title={title} 
            coverImage={project.cover_image} 
          />
        </div>
      </div>

      {nextProject?.slug && (
        <Link
          href={`/work/${nextProject.slug}`}
          className={styles.nextProject}
          aria-label={`${dict.portfolio.nextProject}: ${nextTitle}`}
        >
          <span className={styles.nextProjectInner}>
            <span className={styles.nextProjectCopy}>
              <span className={styles.nextProjectLabel}>{dict.portfolio.nextProject}</span>
              <span className={styles.nextProjectTitle}>{nextTitle}</span>
            </span>
            <svg
              className={styles.nextProjectArrow}
              viewBox="0 0 24 24"
              width="28"
              height="28"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </Link>
      )}

      <FloatingWhatsApp />
    </main>
  );
}
