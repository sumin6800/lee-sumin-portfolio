/**
 * SITE CONTENT — edit text here, not inside components.
 * Only information supplied by the designer is used. Nothing invented.
 */

export const profile = {
  name: 'LEE SUMIN',
  firstLine: 'LEE',
  secondLine: 'SUMIN',
  role: 'Product Designer',
  major: 'Industrial Design',
  school: 'Dong-A University',
  interest: 'Product Design',
  philosophy: 'Design that discovers and solves inconveniences in everyday life.',
  // The word inside the philosophy sentence that gets the red accent.
  philosophyAccent: 'inconveniences',
  intro:
    'I work in product design, grounded in Industrial Design at Dong-A University. I start from ordinary moments, look for the small inconveniences people have learned to live with, and turn them into products that simply work better.',
}

/**
 * Software proficiency, as rated by the designer (0–100).
 * The bar graph and level label are drawn from these values.
 */
export const skills = [
  { name: 'Rhino', area: '3D Modeling', level: 75, label: 'Proficient' },
  { name: 'KeyShot', area: 'Rendering', level: 60, label: 'Intermediate' },
  { name: 'Adobe Illustrator', area: 'Graphics', level: 60, label: 'Intermediate' },
  { name: 'Adobe Photoshop', area: 'Image Editing', level: 75, label: 'Proficient' },
]

export const contact = {
  // ⚠ Copied exactly from the brief. Double-check the spelling ("sumim" vs "sumin").
  email: 'sumim68006800@gmail.com',
  mailSubject: 'Hello LEE SUMIN',
  message: 'Open to conversations about product design, collaborations and new opportunities.',
  /**
   * Social / portfolio links. Add a URL to show a link on the live site.
   * Entries without a URL are hidden in production (shown as hints in dev only).
   */
  links: [
    { label: 'Instagram', url: '' },
    { label: 'Behance', url: 'https://www.behance.net/gallery/259563559/HALTO-A-Better-Way-to-Pause' },
    { label: 'LinkedIn', url: '' },
  ] as { label: string; url: string }[],
}

export const nav = [
  { id: 'about', index: '01', label: 'About' },
  { id: 'works', index: '02', label: 'Works' },
  { id: 'contact', index: '03', label: 'Contact' },
] as const
