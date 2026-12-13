import { Reveal } from './Reveal'
import styles from './SectionHead.module.css'

type Props = { index: string; title: string; ko?: string; aside?: string }

/** Thin ruled header used at the top of every section: 01 — About — (aside) */
export function SectionHead({ index, title, ko, aside }: Props) {
  return (
    <Reveal className={styles.head}>
      <span className={`mono ${styles.index}`}>{index}</span>
      <span className={`mono ${styles.title}`}>
        {title}
        {ko && <span className={styles.ko}>{ko}</span>}
      </span>
      {aside && <span className={`mono ${styles.aside}`}>{aside}</span>}
    </Reveal>
  )
}
