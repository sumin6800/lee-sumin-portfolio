import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './HeroField.module.css'

const baseSize = () => (window.innerWidth <= 760 ? 68 : 92)
const PAD = 14

/**
 * Hero background: a fine dot grid and a "viewfinder" that slowly follows the pointer,
 * revealing brighter dots under it. It stands for the designer's way of looking:
 * it OBSERVES while it moves, and when it passes over a subject marked data-observe
 * (the word "inconveniences", the HALTO project) it locks on, frames it and reports FOUND.
 * Touch devices: the viewfinder drifts on its own. Reduced motion: static.
 */
export function HeroField({ ready }: { ready: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = root.current
    const host = el?.parentElement
    if (!el || !host) return

    let w = host.clientWidth
    let h = host.clientHeight
    const pos = { x: w * 0.72, y: h * 0.3 }
    const target = { ...pos }
    // What is drawn: the frame centre and size ease toward a found subject.
    const draw = { x: pos.x, y: pos.y, w: baseSize(), h: baseSize() }
    let pointerActive = false
    let lastMove = 0
    let raf = 0
    let visible = true
    let found: HTMLElement | null = null
    const t0 = performance.now()

    // Subjects the viewfinder can "discover": any element in the hero marked data-observe.
    const subjects = () => Array.from(host.querySelectorAll<HTMLElement>('[data-observe]'))
    const rectOf = (s: HTMLElement) => {
      const hr = host.getBoundingClientRect()
      const r = s.getBoundingClientRect()
      return { x: r.left - hr.left, y: r.top - hr.top, w: r.width, h: r.height }
    }

    const setFound = (next: HTMLElement | null) => {
      if (next === found) return
      found?.removeAttribute('data-found')
      found = next
      found?.setAttribute('data-found', '')
      el.classList.toggle(styles.locked, !!found)
    }

    const write = () => {
      el.style.setProperty('--x', `${draw.x}px`)
      el.style.setProperty('--y', `${draw.y}px`)
      el.style.setProperty('--fw', `${draw.w}px`)
      el.style.setProperty('--fh', `${draw.h}px`)
      if (readout.current) {
        const f = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, '0')
        readout.current.textContent = found
          ? `FOUND — ${found.dataset.observe}`
          : `OBSERVING  ·  X ${f(pos.x)}  Y ${f(pos.y)}`
      }
    }

    const onResize = () => {
      w = host.clientWidth
      h = host.clientHeight
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = host.getBoundingClientRect()
      target.x = e.clientX - r.left
      target.y = e.clientY - r.top
      pointerActive = true
      lastMove = performance.now()
    }
    const onLeave = () => (pointerActive = false)

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const list = subjects()
      // Without a pointer (touch, or idle > 4s): roam slowly, and every other beat
      // settle on one of the subjects, as if noticing it.
      if (!pointerActive || now - lastMove > 4000) {
        const t = (now - t0) / 1000
        const beat = Math.floor(t / 3.6)
        const subject = beat % 2 === 1 && list.length ? list[((beat - 1) / 2) % list.length] : null
        if (subject) {
          const r = rectOf(subject)
          target.x = r.x + r.w / 2
          target.y = r.y + r.h / 2
        } else {
          target.x = w * (0.62 + 0.26 * Math.sin(t * 0.21))
          target.y = h * (0.42 + 0.22 * Math.sin(t * 0.33 + 1.2))
        }
      }
      pos.x += (target.x - pos.x) * 0.06
      pos.y += (target.y - pos.y) * 0.06

      // Lock on when the viewfinder is over a subject.
      let hit: HTMLElement | null = null
      let hr = { x: 0, y: 0, w: 0, h: 0 }
      for (const s of list) {
        const r = rectOf(s)
        if (pos.x > r.x - 12 && pos.x < r.x + r.w + 12 && pos.y > r.y - 12 && pos.y < r.y + r.h + 12) {
          hit = s
          hr = r
          break
        }
      }
      setFound(hit)
      const goal = hit
        ? { x: hr.x + hr.w / 2, y: hr.y + hr.h / 2, w: hr.w + PAD * 2, h: hr.h + PAD * 2 }
        : { x: pos.x, y: pos.y, w: baseSize(), h: baseSize() }
      const k = hit ? 0.14 : 0.2
      draw.x += (goal.x - draw.x) * k
      draw.y += (goal.y - draw.y) * k
      draw.w += (goal.w - draw.w) * k
      draw.h += (goal.h - draw.h) * k
      write()
    }

    write()
    window.addEventListener('resize', onResize)
    if (reduced) return () => window.removeEventListener('resize', onResize)

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(host)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', onResize)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      setFound(null)
    }
  }, [reduced])

  return (
    <div ref={root} className={`${styles.field} ${ready ? styles.ready : ''}`} aria-hidden="true">
      <div className={styles.dots} />
      <div className={styles.lens} />
      <div className={styles.lineX} />
      <div className={styles.lineY} />
      <div className={styles.finder}>
        <span className={`${styles.c} ${styles.tl}`} />
        <span className={`${styles.c} ${styles.tr}`} />
        <span className={`${styles.c} ${styles.bl}`} />
        <span className={`${styles.c} ${styles.br}`} />
        <span className={styles.center} />
        <span ref={readout} className={`mono ${styles.readout}`} />
      </div>
    </div>
  )
}
