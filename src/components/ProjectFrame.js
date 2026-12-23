import Image from 'next/image'
import styles from './ProjectFrame.module.css'

export default function ProjectFrame({
  src,
  alt,
  sizes,
  priority = false,
  className = '',
  imageClassName = '',
  placeholder = null,
  ...rest
}) {
  const frameClass = `${styles.frame} ${className}`.trim()

  if (!src) {
    return (
      <div className={`${frameClass} ${styles.empty}`.trim()} {...rest}>
        {placeholder}
      </div>
    )
  }

  return (
    <div
      className={frameClass}
      style={{ '--project-cover': `url("${src}")` }}
      {...rest}
    >
      <div className={styles.clip}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`${styles.img} ${imageClassName}`.trim()}
        />
      </div>
      <div className={styles.topShade} aria-hidden="true" />
    </div>
  )
}
