'use client';

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { dictionaries } from '../lib/dictionaries';
import styles from './not-found.module.css';

export default function NotFound() {
  const { lang } = useLanguage();
  const dict = dictionaries[lang];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.subtitle}>{dict.portfolio.notFoundMessage}</p>
      <Link href="/" className={styles.backButton}>
        {dict.portfolio.returnHome}
      </Link>
    </div>
  );
}
