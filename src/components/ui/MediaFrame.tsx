import type { CSSProperties } from 'react'
import { resolveMedia } from '../../content/media'
import type { MediaRef } from '../../content/halto'
import styles from './MediaFrame.module.css'
import { VideoOverlay } from './VideoOverlay'

type Props = {
  media: MediaRef
  /** Optional fallback file when `media.file` is missing. */
  fallback?: string
  className?: string
  priority?: boolean
}

/**
 * Shows the original image if it exists in src/assets/halto,
 * otherwise a labelled placeholder with the exact file name to add.
 */
export function MediaFrame({ media, fallback, className = '', priority }: Props) {
  const src = resolveMedia(media.file) ?? (fallback ? resolveMedia(fallback) : undefined)
  const style = { aspectRatio: media.ratio ?? '16 / 10' } as CSSProperties
  const fit = media.fit ?? 'cover'

  return (
    <figure className={`${styles.frame} ${className}`} style={style}>
      {src ? (
        <img
          className={styles.img}
          src={src}
          alt={media.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          style={{ objectFit: fit }}
        />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={`Image placeholder: ${media.alt}`}>
          <span className={`${styles.corner} ${styles.tl}`} />
          <span className={`${styles.corner} ${styles.tr}`} />
          <span className={`${styles.corner} ${styles.bl}`} />
          <span className={`${styles.corner} ${styles.br}`} />
          <span className={`mono ${styles.phLabel}`}>Image</span>
          <span className={`mono ${styles.phFile}`}>
            {media.file}
            <em> · {media.ratio?.replace(/\s/g, '') ?? '16/10'}</em>
          </span>
        </div>
      )}
      {src && media.video && <VideoOverlay video={media.video} />}
      {media.caption &&<figcaption className={`mono ${styles.caption}`}>{media.caption}</figcaption>}
    </figure>
  )
}
