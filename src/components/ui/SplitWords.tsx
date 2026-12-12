import type { CSSProperties } from 'react'
import { useInView } from '../../hooks/useInView'
import styles from './SplitWords.module.css'

type Props = {
  text: string
  /** Word (or phrase fragment) to colour red. */
  accent?: string
  className?: string
  stagger?: number
}

/** Word-by-word masked text reveal for large editorial statements. */
export function SplitWords({ text, accent, className = '', stagger = 55 }: Props) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.3 })
  const words = text.split(' ')
  return (
    <span ref={ref} className={`${styles.root} ${inView ? styles.shown : ''} ${className}`}>
      <span className="visually-hidden">{text}</span>
      {words.map((w, i) => {
        const isAccent = accent && w.toLowerCase().replace(/[^a-z]/g, '') === accent.toLowerCase()
        return (
          <span key={i} className={styles.word} aria-hidden="true">
            <span className={`${styles.inner} ${isAccent ? styles.accent : ''}`} style={{ '--d': `${i * stagger}ms` } as CSSProperties}>
              {w}
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </span>
  )
}
