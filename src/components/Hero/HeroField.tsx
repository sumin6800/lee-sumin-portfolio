import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './HeroField.module.css'

const baseSize = () => (window.innerWidth <= 760 ? 68 : 92)
const PAD = 14
const TOUR_KEY = 'ls-viewfinder-tour'

type Step = { at: number; subject: number | null; en: string; ko: string }

/** First-visit guide: the viewfinder shows what it does, once per browser session. */
const TOUR: Step[] = [
  { at: 0, subject: null, en: 'Observe', ko: '뷰파인더가 화면을 관찰합니다' },
  { at: 2600, subject: 0, en: 'Found', ko: '일상 속 불편함을 발견하고' },
  { at: 5400, subject: 1, en: 'Solved', ko: '해결합니다 — HALTO' },
  { at: 8200, subject: null, en: 'Your turn', ko: '' },
]
const TOUR_END = 10800

/**
 * Hero viewfinder. It stands for the designer's way of looking:
 * it OBSERVES while it moves, and when it passes over a subject marked data-observe
 * (the word "inconveniences", the HALTO project) it CAPTURES it — the frame snaps onto
 * the subject with a shutter flash, the rest of the hero dims, and it reports FOUND.
 * New visitors get a short guided demo first. Reduced motion: static, no demo.
 */
export function HeroField({ ready }: { ready: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const over = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const flash = useRef<HTMLSpanElement>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const guide = useRef<HTMLDivElement>(null)
  const readyRef = useRef(ready)
  readyRef.current = ready
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = root.current
    const ov = over.current
    const host = el?.parentElement
    if (!el || !ov || !host) return

    const touch = window.matchMedia('(hover: none)').matches
    let w = host.clientWidth
    let h = host.clientHeight
    const pos = { x: w * 0.72, y: h * 0.3 }
    const target = { ...pos }
    const draw = { x: pos.x, y: pos.y, w: baseSize(), h: baseSize() }
    let pointerActive = false
    let lastMove = 0
    let raf = 0
    let visible = true
    let found: HTMLElement | null = null
    const t0 = performance.now()

    // Guided demo state
    let tourStart = 0
    let tourDone = (() => {
      try {
        return sessionStorage.getItem(TOUR_KEY) === '1' && !location.search.includes('tour')
      } catch {
        return false
      }
    })()
    let stepIdx = -1

    const subjects = () => Array.from(host.querySelectorAll<HTMLElement>('[data-observe]'))
    const rectOf = (s: HTMLElement) => {
      const hr = host.getBoundingClientRect()
      const r = s.getBoundingClientRect()
      return { x: r.left - hr.left, y: r.top - hr.top, w: r.width, h: r.height }
    }

    const setGuide = (step: Step | null) => {
      const g = guide.current
      if (!g) return
      if (!step) {
        g.classList.remove(styles.guideOn)
        return
      }
      const ko = step.en === 'Your turn' ? (touch ? '화면을 둘러보세요 — 뷰파인더가 계속 관찰합니다' : '커서를 움직여 직접 관찰해 보세요') : step.ko
      g.innerHTML = `<span class="${styles.gIdx}">${String(Math.min(stepIdx + 1, 3)).padStart(2, '0')} / 03</span><span class="${styles.gEn}">${step.en}</span><span class="${styles.gKo}">${ko}</span>`
      g.classList.remove(styles.guideOn)
      void g.offsetWidth
      g.classList.add(styles.guideOn)
    }

    const endTour = () => {
      if (tourDone) return
      tourDone = true
      try {
        sessionStorage.setItem(TOUR_KEY, '1')
      } catch {
        /* private mode */
      }
      el.classList.remove(styles.touring)
      ov.classList.remove(styles.touring)
      setGuide(null)
    }

    const capture = () => {
      frame.current?.animate(
        [
          { transform: 'scale(1.4)', opacity: 0 },
          { transform: 'scale(0.96)', opacity: 1, offset: 0.65 },
          { transform: 'scale(1)', opacity: 1 },
        ],
        { duration: 560, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
      )
      flash.current?.animate([{ opacity: 0.55 }, { opacity: 0 }], { duration: 700, easing: 'ease-out' })
    }

    const setFound = (next: HTMLElement | null) => {
      if (next === found) return
      found?.removeAttribute('data-found')
      found = next
      found?.setAttribute('data-found', '')
      el.classList.toggle(styles.locked, !!found)
      ov.classList.toggle(styles.locked, !!found)
      if (found) capture()
    }

    const write = () => {
      for (const n of [el, ov]) {
        n.style.setProperty('--x', `${draw.x}px`)
        n.style.setProperty('--y', `${draw.y}px`)
        n.style.setProperty('--fw', `${draw.w}px`)
        n.style.setProperty('--fh', `${draw.h}px`)
      }
      const g = guide.current
      if (g && g.classList.contains(styles.guideOn)) {
        const left = draw.x - draw.w / 2
        const gw = g.offsetWidth
        const off = Math.min(0, w - 16 - (left + gw))
        g.style.setProperty('--gx', `${Math.max(16 - left, off)}px`)
      }
      if (readout.current) {
        const f = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, '0')
        if (found) {
          const i = subjects().indexOf(found) + 1
          readout.current.textContent = `● FOUND ${String(i).padStart(2, '0')} — ${found.dataset.observe}`
        } else {
          readout.current.textContent = `OBSERVING  ·  X ${f(pos.x)}  Y ${f(pos.y)}`
        }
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
    // Any deliberate action skips the demo.
    const skip = () => endTour()

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const list = subjects()

      // ——— Guided demo (first visit) ———
      let touring = false
      if (!tourDone && readyRef.current) {
        if (!tourStart) {
          tourStart = now + 2200 // let the hero type settle first
          el.classList.add(styles.touring)
          ov.classList.add(styles.touring)
        }
        const t = now - tourStart
        if (t >= 0) {
          if (t > TOUR_END) endTour()
          else {
            touring = true
            let idx = 0
            for (let i = 0; i < TOUR.length; i++) if (t >= TOUR[i].at) idx = i
            const step = TOUR[idx]
            if (idx !== stepIdx) {
              stepIdx = idx
              setGuide(step)
            }
            const s = step.subject !== null ? list[step.subject] : null
            if (s) {
              const r = rectOf(s)
              target.x = r.x + r.w / 2
              target.y = r.y + r.h / 2
            } else if (idx === 0) {
              const k = t / 2600
              target.x = w * (0.3 + 0.4 * k)
              target.y = h * (0.32 + 0.06 * Math.sin(k * Math.PI))
            } else {
              target.x = w * 0.62
              target.y = h * 0.36
            }
          }
        }
      }

      // ——— Free roam when there is no pointer (touch, or idle > 4s) ———
      if (!touring && (!pointerActive || now - lastMove > 4000)) {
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
      const ease = touring ? 0.045 : 0.06
      pos.x += (target.x - pos.x) * ease
      pos.y += (target.y - pos.y) * ease

      // ——— Capture when over a subject ———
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
      const k = hit ? 0.22 : 0.2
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
    window.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)
    window.addEventListener('wheel', skip, { passive: true })
    window.addEventListener('touchmove', skip, { passive: true })
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (!visible) endTour()
    })
    io.observe(host)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', onResize)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchmove', skip)
      setFound(null)
    }
  }, [reduced])

  return (
    <>
      <div ref={root} className={`${styles.field} ${ready ? styles.ready : ''}`} aria-hidden="true">
        <div className={styles.dots} />
        <div className={styles.lens} />
        <div className={styles.lineX} />
        <div className={styles.lineY} />
      </div>
      <div ref={over} className={`${styles.over} ${ready ? styles.ready : ''}`} aria-hidden="true">
        <div className={styles.shade} />
        <div className={styles.finder}>
          <div ref={frame} className={styles.frame}>
            <span ref={flash} className={styles.flash} />
            <span className={`${styles.c} ${styles.tl}`} />
            <span className={`${styles.c} ${styles.tr}`} />
            <span className={`${styles.c} ${styles.bl}`} />
            <span className={`${styles.c} ${styles.br}`} />
          </div>
          <span className={styles.center} />
          <span ref={readout} className={`mono ${styles.readout}`} />
          <div ref={guide} className={styles.guide} />
        </div>
      </div>
    </>
  )
}
