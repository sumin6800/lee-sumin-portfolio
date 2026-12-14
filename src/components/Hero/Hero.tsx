import { halto } from '../../content/halto'
import { profile } from '../../content/site'
import { MediaFrame } from '../ui/MediaFrame'
import { Reveal } from '../ui/Reveal'
import { HeroField } from './HeroField'
import styles from './Hero.module.css'

export function Hero({ ready }: { ready: boolean }) {
  const [before, after] = profile.philosophy.split(profile.philosophyAccent)

  return (
    <section id="home" className={`${styles.hero} ${ready ? styles.ready : ''}`} aria-label="Introduction">
      <HeroField ready={ready} />
      <div className={`container ${styles.inner}`}>
        <div className={`mono ${styles.meta}`}>
          <Reveal active={ready} delay={900}>(Portfolio)</Reveal>
          <Reveal active={ready} delay={980} className={styles.metaMid}>
            {profile.major} — {profile.school}
          </Reveal>
          <Reveal active={ready} delay={1060} className={styles.metaEnd}>
            Field: {profile.interest}
          </Reveal>
        </div>

        <h1 className={styles.stage}>
          <span className="visually-hidden">
            {profile.name}, {profile.role}
          </span>

          <span className={styles.nameLine} aria-hidden="true">
            <Reveal active={ready} variant="mask" as="span" className={styles.word}>
              {profile.firstLine}
            </Reveal>
            <Reveal active={ready} variant="mask" as="span" delay={140} className={styles.word}>
              {profile.secondLine}
            </Reveal>
          </span>

          <span className={styles.role} aria-hidden="true">
            <Reveal active={ready} variant="mask" as="span" delay={420}>
              <span className={styles.roleMark} />
              PRODUCT
            </Reveal>
            <Reveal active={ready} variant="mask" as="span" delay={520}>
              DESIGNER
            </Reveal>
          </span>

          <span className={styles.rule} aria-hidden="true" />
        </h1>

        <div className={styles.foot}>
          <Reveal active={ready} delay={1100} className={styles.philo}>
            <span className={`mono ${styles.label}`}>Design Philosophy</span>
            <p>
              {before}
              <em data-observe="INCONVENIENCE">{profile.philosophyAccent}</em>
              {after}
            </p>
            <span className={`ko ${styles.philoKo}`}>{profile.philosophyKo}</span>
          </Reveal>

          <Reveal active={ready} delay={1240} className={styles.featuredWrap}>
            <div className={styles.featured} data-observe="HALTO">
              <a href="#works" className={styles.fMain} aria-label={`View project: ${halto.name}, ${halto.tagline}`}>
                <span className={styles.thumb}>
                  <MediaFrame media={halto.cover} fallback="06-final-rendering" priority />
                </span>
                <span className={styles.fText}>
                  <span className={`mono ${styles.label}`}>Featured Project — 01</span>
                  <span className={styles.fName}>{halto.name}</span>
                  <span className={`mono ${styles.fTag}`}>{halto.tagline}</span>
                  <span className={`ko ${styles.fKo}`}>{halto.taglineKo}</span>
                </span>
              </a>
              <span className={styles.ctas}>
                <a href="#works" className={`mono ${styles.cta} ${styles.ctaPrimary}`}>
                  View Project <span className="ko">프로젝트 보기</span>
                  <span className={styles.ctaArrow} aria-hidden="true">↓</span>
                </a>
                <a href={halto.behance} target="_blank" rel="noopener noreferrer" className={`mono ${styles.cta}`}>
                  Behance
                  <span className={styles.ctaArrow} aria-hidden="true">↗</span>
                </a>
              </span>
            </div>
          </Reveal>

          <Reveal active={ready} delay={1300} className={styles.scroll}>
            <a href="#about" className="mono" aria-label="Scroll to About">
              Scroll
              <span className={styles.scrollLine} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
