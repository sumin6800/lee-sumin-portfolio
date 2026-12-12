/**
 * Auto-discovers images and videos placed in src/assets/halto at build time.
 * resolveMedia('01-background') -> URL or undefined (=> placeholder).
 */
const images = import.meta.glob('../assets/halto/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const videos = import.meta.glob('../assets/halto/*.{mp4,webm,MP4,WEBM}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const index = (files: Record<string, string>) => {
  const map = new Map<string, string>()
  for (const [path, url] of Object.entries(files)) {
    map.set(path.split('/').pop()!.replace(/\.[^.]+$/, '').toLowerCase(), url)
  }
  return map
}

const imageByName = index(images)
const videoByName = index(videos)

export function resolveMedia(file: string): string | undefined {
  return imageByName.get(file.toLowerCase())
}

export function resolveVideo(file: string): string | undefined {
  return videoByName.get(file.toLowerCase())
}
