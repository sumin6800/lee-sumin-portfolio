import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import type { HaltoSlide } from '../../content/halto'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Slide } from './Slide'
import styles from './HaltoSlider.module.css'

type Props = { slides: HaltoSlide[] }

const DRAG_START = 8 // px before a gesture is classified as horizontal / vertical
const SWIPE_RATIO = 0.14 // fraction of slide width needed to change slide
const FLICK_VELOCITY = 0.45 // px / ms

/**
 * Horizontal project slider.
 * - Buttons, chapter tabs, keyboard (← → Home End), mouse drag, touch swipe, horizontal trackpad wheel.
 * - Vertical page scrolling is never blocked: touch-action: pan-y, and gestures that start vertical are released.
 */
export function HaltoSlider({ slides }: Props) {
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const reduced = useReducedMotion()

  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const step = useRef(0) // slide width + gap in px
  const maxOffset = useRef(Infinity) // furthest the track may move left
  const indexRef = useRef(0)
  const drag = useRef({ id: -1, x: 0, y: 0, t: 0, dx: 0, axis: '' as '' | 'x' | 'y', moved: false })
  const wheelLock = useRef(0)

  const go = useCallback(
    (i: number) => {
      const next = Math.max(0, Math.min(count - 1, i))
      indexRef.current = next
      setIndex(next)
    },
    [count],
  )

  const applyOffset = useCallback((extra = 0, animate = true) => {
    const track = trackRef.current
    if (!track) return
    track.style.transition = animate ? '' : 'none'
    // Never scroll past the point where the last slide ends at the right content edge.
    const base = Math.min(indexRef.current * step.current, maxOffset.current)
    track.style.transform = `translate3d(${-base + extra}px,0,0)`
  }, [])

  // Measure slide step on resize.
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const first = track.children[0] as HTMLElement | undefined
      const second = track.children[1] as HTMLElement | undefined
      if (!first) return
      step.current = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth
      const viewport = track.parentElement as HTMLElement
      const padStart = parseFloat(getComputedStyle(viewport).paddingInlineStart) || 0
      const visible = viewport.clientWidth - padStart * 2
      maxOffset.current = Math.max(0, track.scrollWidth - visible)
      applyOffset(0, false)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [applyOffset])

  useEffect(() => {
    applyOffset(0, true)
  }, [index, applyOffset])

  // ——— Pointer (mouse + touch + pen) ———
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, axis: '', moved: false }
  }

  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current
    if (d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y

    if (!d.axis) {
      if (Math.abs(dx) < DRAG_START && Math.abs(dy) < DRAG_START) return
      d.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
      if (d.axis === 'x') {
        viewportRef.current?.setPointerCapture(e.pointerId)
        setDragging(true)
      } else {
        d.id = -1 // vertical intent: let the page scroll
        return
      }
    }
    if (d.axis !== 'x') return
    d.moved = true
    // Rubber-band resistance at the ends.
    const atStart = indexRef.current === 0 && dx > 0
    const atEnd = indexRef.current === count - 1 && dx < 0
    d.dx = atStart || atEnd ? dx * 0.3 : dx
    applyOffset(d.dx, false)
  }

  const endDrag = (e: PointerEvent) => {
    const d = drag.current
    if (d.id !== e.pointerId) return
    d.id = -1
    if (d.axis !== 'x') return
    setDragging(false)
    const dt = Math.max(1, performance.now() - d.t)
    const velocity = d.dx / dt
    const threshold = step.current * SWIPE_RATIO
    if (d.dx < -threshold || velocity < -FLICK_VELOCITY) go(indexRef.current + 1)
    else if (d.dx > threshold || velocity > FLICK_VELOCITY) go(indexRef.current - 1)
    applyOffset(0, true)
  }

  // Prevent the click that follows a drag from triggering slide clicks.
  const onClickCapture = (e: MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  // ——— Horizontal trackpad / shift+wheel ———
  useEffect(() => {
    const vp = viewportRef.current
    if (!vp) return
    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
      if (Math.abs(dx) < 12) return
      e.preventDefault()
      const now = performance.now()
      if (now < wheelLock.current) return
      wheelLock.current = now + 900
      go(indexRef.current + (dx > 0 ? 1 : -1))
    }
    vp.addEventListener('wheel', onWheel, { passive: false })
    return () => vp.removeEventListener('wheel', onWheel)
  }, [go])

  const onKeyDown = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 }
    if (e.key in map) {
      e.preventDefault()
      go(map[e.key])
    }
  }

  const pad = (n: number) => String(n).padStart(2, '0')
  const current = slides[index]
  // Chapters in order, each pointing at its first slide.
  const chapters = slides.reduce<{ name: string; first: number }[]>((acc, s, i) => {
    if (!acc.some((c) => c.name === s.chapter)) acc.push({ name: s.chapter, first: i })
    return acc
  }, [])

  return (
    <div
      className={`${styles.slider} ${dragging ? styles.dragging : ''} ${reduced ? styles.reduced : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="HALTO project details"
      onKeyDown={onKeyDown}
    >
      {/* Top bar: chapters + arrows */}
      <div className={`container ${styles.bar}`}>
        <ol className={styles.tabs} aria-label="Project chapters">
          {chapters.map((c, i) => {
            const on = c.name === current.chapter
            return (
              <li key={c.name}>
                <button
                  type="button"
                  className={`${styles.tab} ${on ? styles.tabActive : ''}`}
                  aria-current={on ? 'step' : undefined}
                  onClick={() => go(c.first)}
                >
                  <span className="mono">{pad(i + 1)}</span>
                  <span className={styles.tabLabel}>{c.name}</span>
                </button>
              </li>
            )
          })}
        </ol>

        <p className={`mono ${styles.currentChapter}`} aria-hidden="true">
          <span>{pad(chapters.findIndex((c) => c.name === current.chapter) + 1)}</span> {current.chapter}
          {current.part ? ` · ${current.part}` : ''}
        </p>

        <div className={styles.arrows}>
          <button type="button" className={styles.arrow} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6" /></svg>
          </button>
          <button type="button" className={styles.arrow} onClick={() => go(index + 1)} disabled={index === count - 1} aria-label="Next slide">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>

      {/* Slides */}
      <div
        ref={viewportRef}
        className={styles.viewport}
        tabIndex={0}
        aria-label="Slides. Use arrow keys, drag or swipe to navigate."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div ref={trackRef} className={styles.track}>
          {slides.map((s, i) => (
            <Slide key={s.id} slide={s} position={i + 1} total={count} active={i === index} onSelect={() => go(i)} />
          ))}
        </div>
      </div>

      {/* Bottom bar: progress indicator */}
      <div className={`container ${styles.foot}`}>
        <span className={`mono ${styles.counter}`} aria-live="polite" aria-atomic="true">
          <span className={styles.counterNow}>{pad(index + 1)}</span> / {pad(count)}
          <span className="visually-hidden">: {current.chapter}{current.part ? ` — ${current.part}` : ''}</span>
        </span>
        <div className={styles.progress} aria-hidden="true">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              tabIndex={-1}
              className={`${styles.seg} ${i <= index ? styles.segOn : ''}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <span className={`mono ${styles.hint}`}>
          <span className={styles.hintDesktop}>Drag or use ← →</span>
          <span className={styles.hintTouch}>Swipe</span>
        </span>
      </div>
    </div>
  )
}
