import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { nav, profile } from '../../content/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import styles from './Header.module.css'

const ids = nav.map((n) => n.id)

export function Header() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  // Solid background after leaving the top; hide on scroll down, show on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 320 && y > lastY.current + 2)
      if (y < lastY.current - 2 || y < 320) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Close the mobile menu if the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 761px)')
    const on = () => mq.matches && setOpen(false)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const cls = [styles.header, scrolled && styles.scrolled, hidden && !open && styles.hidden, open && styles.open]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={cls}>
      <div className={`container ${styles.bar}`}>
        <a href="#home" className={styles.logo} aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
          {profile.name}
          <span className={styles.logoMark} aria-hidden="true" />
        </a>

        <span className={`mono ${styles.center}`}>{profile.role}</span>

        <nav className={styles.nav} aria-label="Main">
          <ul id="site-menu" className={styles.list}>
            {nav.map((item, i) => (
              <li key={item.id} style={{ '--i': i } as CSSProperties}>
                <a
                  href={`#${item.id}`}
                  className={`${styles.link} ${active === item.id ? styles.active : ''}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className={`mono ${styles.num}`}>{item.index}</span>
                  <span className={styles.label}>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="mono">{open ? 'Close' : 'Menu'}</span>
          <span className={styles.burger} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
