import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './HeroField.module.css'

/**
 * Hero background: a fine dot grid and a "viewfinder" that slowly follows the pointer,
 * revealing brighter dots under it — a quiet nod to discovering things in everyday life.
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
    let pointerActive = false
    let lastMove = 0
    let raf = 0
    let visible = true
    const t0 = performance.now()

    const write = () => {
      el.style.setProperty('--x', `${pos.x}px`)
      el.style.setProperty('--y', `${pos.y}px`)
      if (readout.current) {
        const f = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, '0')
        readout.current.textContent = `X ${f(pos.x)}  ·  Y ${f(pos.y)}`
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
      // Without a pointer (touch, or idle > 4s) drift along a slow Lissajous path.
      if (!pointerActive || now - lastMove > 4000) {
        const t = (now - t0) / 1000
        target.x = w * (0.62 + 0.26 * Math.sin(t * 0.21))
        target.y = h * (0.42 + 0.22 * Math.sin(t * 0.33 + 1.2))
      }
      pos.x += (target.x - pos.x) * 0.06
      pos.y += (target.y - pos.y) * 0.06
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
