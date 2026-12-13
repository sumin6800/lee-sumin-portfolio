import { halto } from '../../content/halto'
import { resolveMedia } from '../../content/media'
import { Reveal } from '../ui/Reveal'
import { SectionHead } from '../ui/SectionHead'
import { HaltoSlider } from './HaltoSlider'
import styles from './Works.module.css'

export function Works() {
  return (
    <section id="works" className={styles.works} aria-labelledby="works-heading">
      <div className="container">
        <SectionHead index="02" title="Works" aside="(Selected Project — 01)" />

        <h2 id="works-heading" className={styles.title}>
          <Reveal variant="mask" as="span">
            {halto.name.slice(0, -1)}
            <span className={styles.titleAccent}>{halto.name.slice(-1)}</span>
          </Reveal>
        </h2>

        <div className={styles.intro}>
          <Reveal className={styles.side}>
            <span className="mono">{halto.tagline}</span>
            <span className={styles.slogan}>{halto.slogan}</span>
            <a href={halto.behance} target="_blank" rel="noopener noreferrer" className={styles.behance}>
              <span className="mono">View on Behance</span>
              <span aria-hidden="true" className={styles.behanceArrow}>↗</span>
            </a>
          </Reveal>
          <Reveal className={styles.summary} delay={100}>
            <p>{halto.summary}</p>
          </Reveal>
          <Reveal as="dl" className={styles.meta} delay={200}>
            {halto.meta.map((m) => (
              <div key={m.label}>
                <dt className="mono">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>

        {/* ——— Problem ——— */}
        <Reveal className={styles.problem}>
          <img src={resolveMedia(halto.problem.image.file)} alt={halto.problem.image.alt} loading="lazy" className={styles.problemImg} />
          <div className={styles.problemOverlay}>
            <span className="mono">(Problem)</span>
            <h3>{halto.problem.title}</h3>
            <p>{halto.problem.text}</p>
          </div>
        </Reveal>

        <ul className={styles.points}>
          {halto.problem.points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100} className={styles.point}>
              <img src={resolveMedia(p.image.file)} alt={p.image.alt} loading="lazy" />
              <div className={styles.pointBody}>
                <span className="mono">Pain Point {String(i + 1).padStart(2, '0')}</span>
                <strong>{p.title}</strong>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* ——— Key features ——— */}
        <div className={styles.featHead}>
          <span className="mono">(Key Features)</span>
          <span className={`mono ${styles.featCount}`}>04</span>
        </div>
        <ol className={styles.features}>
          {halto.features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 90} className={styles.feature}>
              <div className={styles.featImg}>
                <img src={resolveMedia(f.image.file)} alt={f.image.alt} loading="lazy" />
                <span className={`mono ${styles.featureNo}`}>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <strong>{f.title}</strong>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>

      <HaltoSlider slides={halto.slides} />

      <div className="container">
        <Reveal>
          <a href={halto.behance} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            <span className={`mono ${styles.ctaLabel}`}>Full project on Behance</span>
            <span className={styles.ctaText}>
              See the full HALTO case study <span aria-hidden="true" className={styles.ctaArrow}>↗</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
