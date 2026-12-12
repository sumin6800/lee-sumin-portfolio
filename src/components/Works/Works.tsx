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
      </div>

      <HaltoSlider slides={halto.slides} />
    </section>
  )
}
