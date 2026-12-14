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
        {slide.titleKo && <span className={`ko ${styles.titleKo}`}>{slide.titleKo}</span>}
      </h3>
      <p className={`${styles.body} ${styles.item}`} style={n(2)}>
        {slide.text}
        {slide.textKo && <span className={`ko ${styles.bodyKo}`}>{slide.textKo}</span>}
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
            {slide.stat.labelKo && <span className="ko" style={{ display: 'inline' }}> · {slide.stat.labelKo}</span>}
          </p>
        </div>
      </>
    )
  } else if (layout === 'concept' && slide.concept) {
    const c = slide.concept
    content = (
      <>
        {text}
        <ol className={styles.values}>
          {c.values.map((v, i) => (
            <li key={v.en} className={`${styles.value} ${styles.item}`} style={n(i + 3)}>
              <span className={`mono ${styles.valueIdx}`}>{pad(i + 1)}</span>
              <span className={styles.valueEn}>{v.en}</span>
              <span className={`ko ${styles.valueKo}`}>{v.ko}</span>
            </li>
          ))}
        </ol>
        <div className={`${styles.conceptBox} ${styles.item}`} style={n(6)}>
          <span className={`mono ${styles.conceptLabel}`}>Concept</span>
          <h4 className={styles.conceptHead}>
            {c.heading}
            <span className={`ko ${styles.conceptHeadKo}`}>{c.headingKo}</span>
          </h4>
          <p className={styles.conceptText}>
            {c.text}
            <span className={`ko ${styles.bodyKo}`}>{c.textKo}</span>
          </p>
        </div>
        <div className={`${styles.keywords} ${styles.item}`} style={n(7)}>
          <span className={`mono ${styles.conceptLabel}`}>Design Keywords</span>
          <ul>
            {c.keywords.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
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
                {m.titleKo && <span className={`ko ${styles.stepTitleKo}`}>{m.titleKo}</span>}
                <p>{m.text}</p>
                {m.textKo && <p className={`ko ${styles.stepKo}`}>{m.textKo}</p>}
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
