'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import ProjectFrame from './ProjectFrame'
import { useLanguage } from '../context/LanguageContext'
import { dictionaries } from '../lib/dictionaries'
import styles from '../app/work/[slug]/project.module.css'

export default function ProjectGallery({ images, title, coverImage }) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const { lang } = useLanguage()
  const dict = dictionaries[lang]
  const imageCount = images?.length || 0

  const closeLightbox = useCallback(() => setIsOpen(false), [])

  const nextImage = useCallback((e) => {
    if (e) e.stopPropagation()
    if (imageCount < 2) return
    setCurrentIndex((i) => (i + 1) % imageCount)
  }, [imageCount])

  const prevImage = useCallback((e) => {
    if (e) e.stopPropagation()
    if (imageCount < 2) return
    setCurrentIndex((i) => (i - 1 + imageCount) % imageCount)
  }, [imageCount])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight' && imageCount > 1) nextImage()
      if (e.key === 'ArrowLeft' && imageCount > 1) prevImage()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, imageCount, nextImage, prevImage, closeLightbox])

  if ((!images || images.length === 0) && !coverImage) {
    return <div className={styles.placeholder}>{dict.portfolio.imagesComingSoon}</div>
  }

  if (!images || images.length === 0) return null

  const openLightbox = (index) => {
    setCurrentIndex(index)
    setIsOpen(true)
  }

  return (
    <>
      <div className={styles.gallery}>
        {images.map((url, i) => (
          <ProjectFrame
            key={i}
            src={url}
            alt={`${title} gallery image ${i + 1}`}
            sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 45vw"
            className={styles.galleryImageWrap}
            imageClassName={styles.galleryImg}
            onClick={() => openLightbox(i)}
          />
        ))}
      </div>

      {isOpen && (
        <div
          className={styles.lightbox}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <button className={styles.lightboxClose} aria-label={dict.portfolio.close}>×</button>
          
          {images.length > 1 && (
            <button className={styles.lightboxPrev} onClick={prevImage} aria-label={dict.portfolio.prev}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
          )}
          
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[currentIndex]}
              alt={`${title} enlarged image ${currentIndex + 1}`}
              fill
              className={styles.lightboxImg}
            />
          </div>
          
          {images.length > 1 && (
            <button className={styles.lightboxNext} onClick={nextImage} aria-label={dict.portfolio.next}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          )}
        </div>
      )}
    </>
  )
}
