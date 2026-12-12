import { useEffect, useRef, type CSSProperties } from 'react'
import { resolveMedia, resolveVideo } from '../../content/media'
import type { VideoRef } from '../../content/halto'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './VideoOverlay.module.css'

/**
 * A looping, muted video placed on top of a board image (position in % of the board).
 * Blends into white boards (multiply) and fades out at the bottom edge.
 * Plays only while on screen; stays on its poster when reduced motion is on.
 */
export function VideoOverlay({ video }: { video: VideoRef }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const src = resolveVideo(video.file)
  const poster = video.poster ? resolveMedia(video.poster) : undefined

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      el.pause()
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced, src])

  if (!src) return null

  const style = {
    left: video.box.left,
    top: video.box.top,
    width: video.box.width,
    aspectRatio: video.ratio ?? '16 / 9',
  } as CSSProperties

  return (
    <video
      ref={ref}
      className={`${styles.video} ${video.blend === false ? '' : styles.blend}`}
      style={style}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={video.alt}
      draggable={false}
    />
  )
}
