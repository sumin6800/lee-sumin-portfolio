import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import styles from './Reveal.module.css'

type Props = HTMLAttributes<HTMLElement> & {
  children: ReactNode
  /** 'fade' = soft fade + rise. 'mask' = content slides up out of a clipping mask (text reveal). */
  variant?: 'fade' | 'mask'
  delay?: number
  as?: ElementType
  /** Controlled mode (e.g. hero waits for fonts). Otherwise reveals on scroll into view. */
  active?: boolean
}

export function Reveal({ children, variant = 'fade', delay = 0, as: Tag = 'div', className = '', active, style, ...rest }: Props) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
  const shown = active ?? inView
  const s = { ...style, '--delay': `${delay}ms` } as CSSProperties
  const base = variant === 'mask' ? styles.mask : styles.fade

  return (
    <Tag ref={ref} className={`${base} ${shown ? styles.shown : ''} ${className}`} style={s} {...rest}>
      {variant === 'mask' ? <span className={styles.maskInner}>{children}</span> : children}
    </Tag>
  )
}
