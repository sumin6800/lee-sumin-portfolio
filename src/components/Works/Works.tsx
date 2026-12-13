import { halto } from '../../content/halto'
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

        <div className={styles.block}>
          <Reveal className={styles.blockLabel}>
            <span className="mono">(Problem)</span>
          </Reveal>
          <div className={styles.blockBody}>
            <Reveal as="p" className={styles.problemText} delay={80}>
              {halto.problem.text}
            </Reveal>
            <ul className={styles.points}>
              {halto.problem.points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={140 + i * 80}>
                  <span className="mono">Pain Point {String(i + 1).padStart(2, '0')}</span>
                  <strong>{p.title}</strong>
                  <p>{p.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.block}>
          <Reveal className={styles.blockLabel}>
            <span className="mono">(Key Features)</span>
          </Reveal>
          <ol className={styles.features}>
            {halto.features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={80 + i * 80}>
                <span className={`mono ${styles.featureNo}`}>{String(i + 1).padStart(2, '0')}</span>
                <strong>{f.title}</strong>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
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
