'use client'

import { useLanguage } from '../context/LanguageContext'
import { dictionaries } from '../lib/dictionaries'
import styles from '../app/work/page.module.css'

export default function WorkHeader() {
  const { lang } = useLanguage()
  const dict = dictionaries[lang]

  return (
    <div className={styles.header}>
      <h1 className={styles.title}>
        <span className={styles.titleLine}>{dict.portfolio.workTitle1}</span>
        <span className={styles.titleLine}>{dict.portfolio.workTitle2}</span>
      </h1>
    </div>
  )
}
