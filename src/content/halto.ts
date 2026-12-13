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
  layout: 'wide' | 'full' | 'split' | 'steps' | 'stat'
  images: MediaRef[]
  /** For the "stat" layout */
  stat?: { value: number; label: string; labelKo?: string }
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
  /** Background + pain points (from the Background / Pain Points boards). */
  problem: {
    title: 'Short-term luggage storage for travelers.',
    titleKo: '여행객을 위한 초단기 수하물 보관',
    textKo: '최근 1인 여행과 출장 등 혼자 이동하는 여행객이 증가하고 있지만, 화장실 이용이나 간단한 구매를 위해 잠시 자리를 비울 때 짐을 보관하는 문제는 여전히 불편함으로 남아 있습니다. 대형 캐리어를 함께 이동하기에는 공간이 협소하고, 자리에 두고 이동하기에는 분실이나 도난에 대한 걱정이 따릅니다.',
    text: 'More people travel alone, yet stepping away briefly — for the restroom or a quick purchase — still means dealing with luggage. Large suitcases don’t fit confined spaces, and leaving them unattended raises concerns about loss or theft.',
    image: { file: '01-background', alt: 'Suitcases piled on a baggage carousel in an empty terminal' },
    points: [
      { title: 'Restricted Mobility', titleKo: '이동의 제약', text: 'Large luggage makes it hard to move through narrow spaces.', textKo: '대형 캐리어는 좁은 공간에서의 이동을 어렵게 만듭니다.', image: { file: '02-pain-1', alt: 'A traveler pulling a suitcase through an airport terminal' } },
      { title: 'Security Anxiety', titleKo: '보안 불안', text: 'Leaving it even for a moment creates worries about theft or loss.', textKo: '잠시 자리를 비우는 동안에도 분실이나 도난에 대한 걱정이 생깁니다.', image: { file: '02-pain-2', alt: 'Travelers walking with their luggage in a station hall' } },
    ],
  },
  /** Key features (from the Function, Clamp System and Usage Process boards). */
  features: [
    { title: 'Adjustable Clamp', titleKo: '가변형 클램프', textKo: '레일을 따라 클램프 위치를 좌우로 조절해 16"~24" 캐리어에 대응', text: 'Slides along the rail to fit carriers from 16\" to 24\".', image: { file: '05-function', alt: 'Clamps on a rail holding 16, 20 and 24 inch carriers' } },
    { title: 'Handle Locking', titleKo: '후면 잠금', textKo: '후면 잠금 바가 전진해 손잡이 고정', text: 'A locking bar advances to lock the handle in place.', image: { file: '06-usage-3', alt: 'Locking bar securing the carrier handle' } },
    { title: 'NFC Authentication', titleKo: 'NFC 인증', textKo: 'NFC 칩의 고유 식별 번호(UID)만 스캔해 추가 절차 없이 등록', text: 'Register instantly by scanning an NFC chip — no extra steps.', image: { file: '06-usage-2', alt: 'Tapping a card on the NFC reader' } },
    { title: 'LED Status', titleKo: 'LED 상태 표시', textKo: 'LED로 상태를 직관적으로 확인', text: 'Storage status at a glance.', image: { file: '06-usage-4', alt: 'Green LED showing storage complete' } },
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
