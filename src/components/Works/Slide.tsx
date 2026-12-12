import type { CSSProperties } from 'react'
import type { HaltoSlide } from '../../content/halto'
import { MediaFrame } from '../ui/MediaFrame'
import styles from './Slide.module.css'

type Props = { slide: HaltoSlide; position: number; total: number; active: boolean; onSelect: () => void }

const n = (i: number) => ({ '--n': i }) as CSSProperties
const pad = (i: number) => String(i).padStart(2, '0')

function Donut({ value, active }: { value: number; active: boolean }) {
  const r = 80
  const c = 2 * Math.PI * r
  return (
    <svg className={styles.donut} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r={r} className={styles.donutTrack} />
      <circle
        cx="100"
        cy="100"
        r={r}
        className={styles.donutValue}
        strokeDasharray={c}
        strokeDashoffset={active ? c * (1 - value / 100) : c}
      />
    </svg>
  )
}

export function Slide({ slide, position, total, active, onSelect }: Props) {
  const { layout, images } = slide

  const text = (
    <div className={styles.text}>
      <span className={`mono ${styles.kicker} ${styles.item}`} style={n(0)}>
        <b>{pad(position)}</b> / {pad(total)} — {slide.chapter}
        {slide.part && <em> · {slide.part}</em>}
      </span>
      <h3 className={`${styles.title} ${styles.item}`} style={n(1)}>
        {slide.title}
      </h3>
      <p className={`${styles.body} ${styles.item}`} style={n(2)}>
        {slide.text}
      </p>
    </div>
  )

  let content
  if (layout === 'stat' && slide.stat) {
    content = (
      <>
        {text}
        <div className={styles.stat}>
          <div className={styles.donutWrap}>
            <Donut value={slide.stat.value} active={active} />
            <span className={styles.statValue}>
              <span>
                {slide.stat.value}
                <small>%</small>
              </span>
            </span>
          </div>
          <p className={`mono ${styles.statLabel}`}>
            <b>7 / 10</b> {slide.stat.label}
          </p>
        </div>
      </>
    )
  } else if (layout === 'steps') {
    content = (
      <>
        {text}
        <ol className={styles.stepGrid}>
          {images.map((m, i) => (
            <li key={m.file} className={styles.step}>
              <div className={styles.media}>
                <MediaFrame media={m} />
              </div>
              <div className={`${styles.stepText} ${styles.item}`} style={n(i + 3)}>
                <h4>
                  <span>{pad(i + 1)}</span>
                  {m.title}
                </h4>
                <p>{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </>
    )
  } else {
    content = (
      <>
        <div className={`${styles.media} ${styles.main}`}>
          <MediaFrame media={images[0]} priority={position === 1} />
        </div>
        {text}
      </>
    )
  }

  return (
    <article
      className={`${styles.slide} ${styles[layout]} ${active ? styles.active : ''}`}
      role="group"
      aria-roledescription="slide"
      aria-label={`${position} of ${total}: ${slide.chapter}${slide.part ? ` — ${slide.part}` : ''}`}
      aria-hidden={!active}
      onClick={active ? undefined : onSelect}
    >
      {content}
    </article>
  )
}
