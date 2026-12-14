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
  /** Korean step title / text */
  titleKo?: string
  textKo?: string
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
  titleKo?: string
  textKo?: string
  layout: 'wide' | 'full' | 'split' | 'steps' | 'stat' | 'concept'
  images: MediaRef[]
  /** For the "stat" layout */
  stat?: { value: number; label: string; labelKo?: string }
  /** For the "concept" layout (project goal + concept, from the final report) */
  concept?: {
    values: { en: string; ko: string }[]
    heading: string
    headingKo: string
    text: string
    textKo: string
    keywords: string[]
  }
}

export const halto = {
  name: 'HALTO',
  tagline: 'Smart Luggage Locking Station',
  taglineKo: '스마트 수하물 락킹 스테이션',
  slogan: 'A Better Way to Pause.',
  sloganKo: '잠깐의 멈춤을, 더 자유롭고 안전하게',
  /** Full project on Behance */
  behance: 'https://www.behance.net/gallery/259563559/HALTO-A-Better-Way-to-Pause',
  summary:
    'Short-term luggage storage infrastructure that lets travelers park and secure their carriers safely and easily for a short time — at transit hubs such as airports, railway stations and terminals.',
  summaryKo:
    '공항, 철도역, 터미널과 같은 이동 거점에서 여행객이 캐리어를 짧은 시간 동안 안전하고 간편하게 거치·고정할 수 있도록 설계된 초단기 수하물 보관 인프라.',
  meta: [
    { label: 'Project', value: 'HALTO' },
    { label: 'Type', value: 'Smart Luggage Locking Station', ko: '스마트 수하물 락킹 스테이션' },
    { label: 'Context', value: 'Airports, Railway Stations & Terminals', ko: '공항 · 철도역 · 터미널' },
    { label: 'Field', value: 'Product Design', ko: '제품 디자인' },
  ],
  /** Image used on the hero "featured project" link. */
  cover: { file: '07-final-rendering', alt: 'HALTO holding a carrier handle on the rail', ratio: '4 / 3' } as MediaRef,

  slides: [
    {
      id: 'final',
      chapter: 'Final Rendering',
      title: 'HALTO.',
      text: 'A Better Way to Pause. A smart luggage locking station that holds the carrier by its handle on a rail.',
      textKo: '잠깐의 멈춤을, 더 자유롭고 안전하게. 레일 위에서 캐리어 손잡이를 고정하는 스마트 수하물 락킹 스테이션.',
      layout: 'wide',
      images: [{ file: '07-final-rendering', alt: 'HALTO final rendering — a hand on a carrier handle locked to the rail', ratio: '2400 / 1590' }],
    },
    {
      id: 'insight',
      chapter: 'Insight',
      title: 'Even a short move feels restrictive!',
      titleKo: '잠깐의 이동조차 자유롭지 않아!',
      textKo: '나홀로 여행객 10명 중 7명 이상이 공공 역사 내에서 자리를 비울 때 수하물 처리의 불편을 경험합니다.',
      text: 'More than 7 out of 10 solo travelers experience inconvenience managing their luggage when leaving it unattended in public stations.',
      layout: 'stat',
      images: [],
      stat: { value: 72.4, label: 'solo travelers', labelKo: '나홀로 여행객' },
    },
    {
      id: 'goal',
      chapter: 'Project Goal',
      part: 'Concept',
      title: 'A pause that keeps the journey flowing.',
      titleKo: '여행의 흐름을 끊지 않는 잠깐의 멈춤',
      text: 'Minimizing the unnecessary movement and procedures of short-term luggage storage at airports and railway stations — a public luggage docking system anyone can use with peace of mind.',
      textKo: '공항과 철도역에서 짧은 수하물 보관을 위해 발생하는 불필요한 이동과 절차를 최소화하고, 누구나 안심하고 이동할 수 있는 공공 수하물 거치 시스템을 제안했습니다.',
      layout: 'concept',
      images: [],
      concept: {
        values: [
          { en: 'Instant Access', ko: '간편한 이용' },
          { en: 'Flexible Docking', ko: '유연한 거치' },
          { en: 'Secure Pause', ko: '안전한 고정' },
        ],
        heading: 'A natural pause within the flow of movement.',
        headingKo: '이동의 흐름 속, 자연스러운 멈춤',
        text: 'Inspired by the modern architecture of airports and railway stations: a minimal form with a horizontal rail and a clean silhouette that blends into the space, and precise clamp details that convey functional reliability.',
        textKo: '공항과 철도역의 현대적인 건축 환경에서 영감을 받아, 수평적인 레일 구조와 간결한 실루엣으로 공간과의 일체감을 형성하고, 정밀한 클램프 디테일로 기능적 신뢰성을 전달합니다.',
        keywords: ['Minimalism', 'Precision', 'Seamless', 'Trust'],
      },
    },
    {
      id: 'usage',
      chapter: 'Usage Process',
      title: 'Four steps to pause.',
      titleKo: '네 단계로 끝나는 잠깐의 보관',
      textKo: '손잡이 삽입부터 보관 완료까지, LED로 한눈에 확인합니다.',
      text: 'From inserting the handle to storage complete — confirmed at a glance by the LED.',
      layout: 'steps',
      images: [
        { file: '06-usage-1', alt: 'Inserting the carrier handle into the side clamp', ratio: '702 / 521', title: 'Insert the handle', text: 'Insert the carrier handle into the side clamp.', titleKo: '손잡이 삽입', textKo: '캐리어 손잡이를 측면 클램프로 삽입' },
        { file: '06-usage-2', alt: 'Tapping a card on the NFC reader', ratio: '702 / 521', title: 'NFC Authentication', text: 'Register instantly by simply scanning the NFC chip’s UID — no extra steps.', titleKo: 'NFC 인증', textKo: '카드 내부 NFC 칩의 고유 식별 번호(UID)만 단순 스캔해 추가 절차 없이 정보 등록' },
        { file: '06-usage-3', alt: 'Locking bar securing the handle', ratio: '702 / 521', title: 'Lock', text: 'The locking bar advances to lock the handle in place.', titleKo: '후면 잠금', textKo: '후면 잠금 바가 전진해 손잡이 고정' },
        { file: '06-usage-4', alt: 'Green LED showing storage complete', ratio: '702 / 521', title: 'Storage Complete', text: 'Intuitive status check via LED.', titleKo: '보관 완료', textKo: 'LED로 상태를 직관적으로 확인' },
      ],
    },
    {
      id: 'in-use',
      chapter: 'Usage Process',
      part: 'In Use',
      title: 'Dock, tap, and go.',
      titleKo: 'HALTO 사용 장면',
      text: 'Insert the handle and tap the card — the LED turns from red to green, and the carrier stays locked while you step away.',
      textKo: '손잡이를 넣고 카드를 태그하면 LED가 빨간색에서 초록색으로 바뀌고, 캐리어가 고정된 채로 자리를 비울 수 있습니다.',
      layout: 'wide',
      images: [
        {
          file: '08-in-use',
          alt: 'A traveler docks a carrier handle in HALTO, taps a card, and the LED turns green',
          ratio: '16 / 9',
          video: {
            file: '08-in-use',
            poster: '08-in-use',
            alt: 'HALTO in use: inserting the handle, tapping a card, LED turning from red to green',
            box: { left: '0%', top: '0%', width: '100%' },
            ratio: '16 / 9',
            blend: false,
          },
        },
      ],
    },
    {
      id: 'clamp',
      chapter: 'Product Introduction',
      part: 'Adjustable Clamp System',
      title: 'Adjustable Clamp System.',
      titleKo: '가변형 클램프 시스템',
      textKo: '레일을 따라 클램프의 위치를 좌우로 자유롭게 조절하여 다양한 크기와 규격의 캐리어에 유연하게 대응',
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
