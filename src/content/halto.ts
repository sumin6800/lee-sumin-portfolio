/**
 * HALTO — project content (text taken from the designer's Behance boards).
 *
 * IMAGES / VIDEOS live in src/assets/halto/ and are matched by file name (without extension).
 * A missing image shows a labelled placeholder instead — no renders are faked.
 */

export type VideoRef = {
  /** Video file name in src/assets/halto without extension (.mp4 / .webm) */
  file: string
  alt: string
  /** Optional poster image file name */
  poster?: string
  /** Position on top of the board image, in % of the board */
  box: { left: string; top: string; width: string }
  ratio?: string
  /** Multiply-blend into a white board (default true) */
  blend?: boolean
}

export type MediaRef = {
  /** File name inside src/assets/halto without extension, e.g. "01-background" */
  file: string
  alt: string
  /** CSS aspect-ratio; match the original so nothing is cropped, e.g. "2400 / 1394" */
  ratio?: string
  caption?: string
  /** "cover" fills the frame (may crop edges), "contain" shows the whole image. */
  fit?: 'cover' | 'contain'
  /** Step title / text (usage process) */
  title?: string
  text?: string
  /** A looping video placed on top of this image */
  video?: VideoRef
}

export type HaltoSlide = {
  id: string
  chapter: string
  /** Optional sub-title shown after the chapter */
  part?: string
  title: string
  text: string
  layout: 'wide' | 'full' | 'split' | 'steps' | 'stat'
  images: MediaRef[]
  /** For the "stat" layout */
  stat?: { value: number; label: string }
}

export const halto = {
  name: 'HALTO',
  tagline: 'Smart Luggage Locking Station',
  slogan: 'A Better Way to Pause.',
  /** Full project on Behance */
  behance: 'https://www.behance.net/gallery/259563559/HALTO-A-Better-Way-to-Pause',
  summary:
    'Short-term luggage storage infrastructure that lets travelers park and secure their carriers safely and easily for a short time — at transit hubs such as airports, railway stations and terminals.',
  meta: [
    { label: 'Project', value: 'HALTO' },
    { label: 'Type', value: 'Smart Luggage Locking Station' },
    { label: 'Context', value: 'Airports, Railway Stations & Terminals' },
    { label: 'Field', value: 'Product Design' },
  ],
  /** Background + pain points (from the Background / Pain Points boards). */
  problem: {
    title: 'Short-term luggage storage for travelers.',
    text: 'More people travel alone, yet stepping away briefly — for the restroom or a quick purchase — still means dealing with luggage. Large suitcases don’t fit confined spaces, and leaving them unattended raises concerns about loss or theft.',
    image: { file: '01-background', alt: 'Suitcases piled on a baggage carousel in an empty terminal' },
    points: [
      { title: 'Restricted Mobility', text: 'Large luggage makes it hard to move through narrow spaces.', image: { file: '02-pain-1', alt: 'A traveler pulling a suitcase through an airport terminal' } },
      { title: 'Security Anxiety', text: 'Leaving it even for a moment creates worries about theft or loss.', image: { file: '02-pain-2', alt: 'Travelers walking with their luggage in a station hall' } },
    ],
  },
  /** Key features (from the Function, Clamp System and Usage Process boards). */
  features: [
    { title: 'Adjustable Clamp', text: 'Slides along the rail to fit carriers from 16\" to 24\".', image: { file: '05-function', alt: 'Clamps on a rail holding 16, 20 and 24 inch carriers' } },
    { title: 'Handle Locking', text: 'A locking bar advances to lock the handle in place.', image: { file: '06-usage-3', alt: 'Locking bar securing the carrier handle' } },
    { title: 'NFC Authentication', text: 'Register instantly by scanning an NFC chip — no extra steps.', image: { file: '06-usage-2', alt: 'Tapping a card on the NFC reader' } },
    { title: 'LED Status', text: 'Storage status at a glance.', image: { file: '06-usage-4', alt: 'Green LED showing storage complete' } },
  ],
  /** Image used on the hero "featured project" link. */
  cover: { file: '07-final-rendering', alt: 'HALTO holding a carrier handle on the rail', ratio: '4 / 3' } as MediaRef,

  slides: [
    {
      id: 'final',
      chapter: 'Final Rendering',
      title: 'HALTO.',
      text: 'A Better Way to Pause. A smart luggage locking station that holds the carrier by its handle on a rail.',
      layout: 'wide',
      images: [{ file: '07-final-rendering', alt: 'HALTO final rendering — a hand on a carrier handle locked to the rail', ratio: '2400 / 1590' }],
    },
    {
      id: 'insight',
      chapter: 'Insight',
      title: 'Even a short move feels restrictive!',
      text: 'More than 7 out of 10 solo travelers experience inconvenience managing their luggage when leaving it unattended in public stations.',
      layout: 'stat',
      images: [],
      stat: { value: 72.4, label: 'solo travelers' },
    },
    {
      id: 'usage',
      chapter: 'Usage Process',
      title: 'Four steps to pause.',
      text: 'From inserting the handle to storage complete — confirmed at a glance by the LED.',
      layout: 'steps',
      images: [
        { file: '06-usage-1', alt: 'Inserting the carrier handle into the side clamp', ratio: '702 / 521', title: 'Insert the handle', text: 'Insert the carrier handle into the side clamp.' },
        { file: '06-usage-2', alt: 'Tapping a card on the NFC reader', ratio: '702 / 521', title: 'NFC Authentication', text: 'Register instantly by simply scanning the NFC chip’s UID — no extra steps.' },
        { file: '06-usage-3', alt: 'Locking bar securing the handle', ratio: '702 / 521', title: 'Lock', text: 'The locking bar advances to lock the handle in place.' },
        { file: '06-usage-4', alt: 'Green LED showing storage complete', ratio: '702 / 521', title: 'Storage Complete', text: 'Intuitive status check via LED.' },
      ],
    },
    {
      id: 'clamp',
      chapter: 'Product Introduction',
      part: 'Adjustable Clamp System',
      title: 'Adjustable Clamp System.',
      text: 'The clamp position can be freely adjusted laterally along the rail to accommodate various carrier sizes and specifications.',
      layout: 'full',
      images: [
        {
          file: '03-clamp-system',
          alt: 'Arrows showing the clamps moving left and right along the rail',
          ratio: '2400 / 813',
          fit: 'contain',
          video: {
            file: '03-clamp-system',
            poster: '03-clamp-system-poster',
            alt: 'Clamps sliding along the rail to fit carriers of different sizes',
            box: { left: '20%', top: '-7.7%', width: '60%' },
          },
        },
      ],
    },
  ] satisfies HaltoSlide[],
}
