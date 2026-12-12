import type { CSSProperties } from 'react'
import { profile, skills } from '../../content/site'
import { useInView } from '../../hooks/useInView'
import { Reveal } from '../ui/Reveal'
import { SectionHead } from '../ui/SectionHead'
import { SplitWords } from '../ui/SplitWords'
import styles from './About.module.css'

const SEGMENTS = 20

function SkillBar({ level, index }: { level: number; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 })
  const filled = Math.round((level / 100) * SEGMENTS)
  return (
    <div
      ref={ref}
      className={`${styles.bar} ${inView ? styles.barOn : ''}`}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={level}
      aria-label={`${level}%`}
    >
      {Array.from({ length: SEGMENTS }, (_, i) => (
        <span
          key={i}
          className={`${styles.seg} ${i < filled ? styles.segFill : ''}`}
          style={{ '--s': `${index * 120 + i * 45}ms` } as CSSProperties}
        />
      ))}
    </div>
  )
}

export function About() {
  const facts = [
    { label: 'Major', value: `${profile.major}, ${profile.school}` },
    { label: 'Interest', value: profile.interest },
    { label: 'Role', value: profile.role },
  ]

  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div className="container">
        <SectionHead index="01" title="About" aside="(Profile)" />

        <div className={`${styles.row} ${styles.statementRow}`}>
          <Reveal className={`mono ${styles.side}`}>Design Philosophy</Reveal>
          <h2 id="about-heading" className={styles.statement}>
            <SplitWords text={`“${profile.philosophy}”`} accent={profile.philosophyAccent} />
          </h2>
        </div>

        <div className={styles.row}>
          <Reveal className={`mono ${styles.side}`}>Introduction</Reveal>
          <Reveal className={styles.intro} delay={100}>
            <p>{profile.intro}</p>
          </Reveal>
          <Reveal className={styles.profile} delay={200}>
            <div className={styles.nameBlock}>
              <span className={`mono ${styles.nameLabel}`}>Name</span>
              <p className={styles.name}>
                {profile.name}
                <span className={styles.nameMark} aria-hidden="true" />
              </p>
            </div>
            <dl className={styles.facts}>
              {facts.map((f) => (
                <div key={f.label} className={styles.fact}>
                  <dt className="mono">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className={styles.skillsBlock}>
          <Reveal className={styles.skillsHead}>
            <span className={`mono ${styles.skillsIndex}`}>Software</span>
            <h3 className={styles.skillsTitle}>
              Software Skills<span className={styles.titleDot}>.</span>
            </h3>
            <span className={`mono ${styles.skillsAside}`}>Self-assessed proficiency</span>
          </Reveal>

          <ul className={styles.skills}>
            {skills.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 90} className={styles.skill}>
                <span className={`mono ${styles.skillIndex}`}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.skillName}>
                  {s.name}
                  <span className={`mono ${styles.skillArea}`}>{s.area}</span>
                </span>
                <SkillBar level={s.level} index={i} />
                <span className={styles.skillValue}>
                  <b>{s.level}</b>
                  <span className="mono">% · {s.label}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
