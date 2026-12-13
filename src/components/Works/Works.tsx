import { halto } from '../../content/halto'
import { Reveal } from '../ui/Reveal'
import { SectionHead } from '../ui/SectionHead'
import { HaltoSlider } from './HaltoSlider'
import styles from './Works.module.css'

export function Works() {
  return (
    <section id="works" className={styles.works} aria-labelledby="works-heading">
      <div className="container">
        <SectionHead index="02" title="Works" ko="작업" aside="(Selected Project — 01)" />

        <h2 id="works-heading" className={styles.title}>
          <Reveal variant="mask" as="span">
            {halto.name.slice(0, -1)}
            <span className={styles.titleAccent}>{halto.name.slice(-1)}</span>
          </Reveal>
        </h2>

        <div className={styles.intro}>
          <Reveal className={styles.side}>
            <span className="mono">{halto.tagline}</span>
            <span className={styles.slogan}>
              {halto.slogan}
              <span className={`ko ${styles.sloganKo}`}>{halto.sloganKo}</span>
            </span>
            <a href={halto.behance} target="_blank" rel="noopener noreferrer" className={styles.behance}>
              <span className="mono">View on Behance</span>
              <span aria-hidden="true" className={styles.behanceArrow}>↗</span>
            </a>
          </Reveal>
          <Reveal className={styles.summary} delay={100}>
            <p>{halto.summary}</p>
            <p className={`ko ${styles.summaryKo}`}>{halto.summaryKo}</p>
          </Reveal>
          <Reveal as="dl" className={styles.meta} delay={200}>
            {halto.meta.map((m) => (
              <div key={m.label}>
                <dt className="mono">{m.label}</dt>
                <dd>
                  {m.value}
                  {m.ko && <span className={`ko ${styles.metaKo}`}>{m.ko}</span>}
                </dd>
              </div>
            ))}
          </Reveal>
        </div>

      </div>

      <HaltoSlider slides={halto.slides} />

      <div className="container">
        <Reveal>
          <a href={halto.behance} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            <span className={`mono ${styles.ctaLabel}`}>Full project on Behance</span>
            <span className={styles.ctaText}>
              See the full HALTO case study <span aria-hidden="true" className={styles.ctaArrow}>↗</span>
              <span className={`ko ${styles.ctaKo}`}>Behance에서 HALTO 프로젝트 전체 보기</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
