import { useState } from 'react'
import { contact, profile } from '../../content/site'
import { Reveal } from '../ui/Reveal'
import { SectionHead } from '../ui/SectionHead'
import styles from './Contact.module.css'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(contact.mailSubject)}`
  const links = contact.links.filter((l) => l.url || import.meta.env.DEV)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      /* clipboard unavailable: the mailto link still works */
    }
  }

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
      <div className="container">
        <SectionHead index="03" title="Contact" ko="연락처" aside="(Get in touch)" />

        <h2 id="contact-heading" className={styles.headline}>
          <Reveal variant="mask" as="span">Let’s</Reveal>
          <Reveal variant="mask" as="span" delay={120} className={styles.indent}>
            talk<span className={styles.dot}>.</span>
          </Reveal>
        </h2>
        <Reveal className={`ko ${styles.headlineKo}`} delay={200}>함께 이야기 나눠요.</Reveal>

        <div className={styles.row}>
          <Reveal className={`mono ${styles.side}`}>Email</Reveal>
          <Reveal className={styles.mailWrap} delay={100}>
            <a href={mailto} className={styles.mail}>
              <span className={styles.mailText}>{contact.email}</span>
              <span className={styles.mailArrow} aria-hidden="true">↗</span>
            </a>
            <button type="button" className={`mono ${styles.copy}`} onClick={copy} aria-live="polite">
              {copied ? 'Copied ✓ 복사됨' : 'Copy address · 주소 복사'}
            </button>
          </Reveal>
        </div>

        <div className={styles.row}>
          <Reveal className={`mono ${styles.side}`}>Message</Reveal>
          <Reveal className={styles.message} delay={100}>
            <p>{contact.message}</p>
            <p className={`ko ${styles.messageKo}`}>{contact.messageKo}</p>
          </Reveal>
          {links.length > 0 && (
            <Reveal as="ul" className={styles.links} delay={200}>
              {links.map((l) =>
                l.url ? (
                  <li key={l.label}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                      <span>{l.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ) : (
                  <li key={l.label}>
                    <span className={`${styles.link} ${styles.linkEmpty}`} title="Add a URL in src/content/site.ts">
                      <span>{l.label}</span>
                      <span className="mono">dev: add URL</span>
                    </span>
                  </li>
                ),
              )}
            </Reveal>
          )}
        </div>

        <footer className={`mono ${styles.footer}`}>
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className={styles.footMid}>
            {profile.role} — {profile.major}, {profile.school}
          </span>
          <a href="#home" className={styles.top}>
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  )
}
