/**
 * SITE CONTENT — edit text here, not inside components.
 * Only information supplied by the designer is used. Nothing invented.
 */

export const profile = {
  name: 'LEE SUMIN',
  firstLine: 'LEE',
  secondLine: 'SUMIN',
  role: 'Product Designer',
  roleKo: '제품 디자이너',
  major: 'Industrial Design',
  school: 'Dong-A University',
  interest: 'Product Design',
  majorKo: '동아대학교 산업디자인',
  interestKo: '제품 디자인',
  philosophy: 'Design that discovers and solves inconveniences in everyday life.',
  // The word inside the philosophy sentence that gets the red accent.
  philosophyAccent: 'inconveniences',
  philosophyKo: '일상 속 불편함을 발견하고 해결하는 디자인.',
  intro:
    'I work in product design, grounded in Industrial Design at Dong-A University. I start from ordinary moments, look for the small inconveniences people have learned to live with, and turn them into products that simply work better.',
  introKo:
    '동아대학교 산업디자인을 바탕으로 제품 디자인을 하고 있습니다. 평범한 일상의 순간에서 출발해 사람들이 익숙해져 버린 작은 불편함을 찾고, 이를 더 잘 작동하는 제품으로 바꿉니다.',
}

/**
 * Software proficiency, as rated by the designer (0–100).
 * The bar graph and level label are drawn from these values.
 */
export const skills = [
  { name: 'Rhino', area: '3D Modeling', areaKo: '3D 모델링', level: 75, label: 'Proficient', labelKo: '능숙' },
  { name: 'KeyShot', area: 'Rendering', areaKo: '렌더링', level: 60, label: 'Intermediate', labelKo: '보통' },
  { name: 'Adobe Illustrator', area: 'Graphics', areaKo: '그래픽', level: 60, label: 'Intermediate', labelKo: '보통' },
  { name: 'Adobe Photoshop', area: 'Image Editing', areaKo: '이미지 편집', level: 75, label: 'Proficient', labelKo: '능숙' },
]

export const contact = {
  // ⚠ Copied exactly from the brief. Double-check the spelling ("sumim" vs "sumin").
  email: 'sumim68006800@gmail.com',
  mailSubject: 'Hello LEE SUMIN',
  message: 'Open to conversations about product design, collaborations and new opportunities.',
  messageKo: '제품 디자인, 협업, 새로운 기회에 대한 이야기라면 언제든 연락 주세요.',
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
