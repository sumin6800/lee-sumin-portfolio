# LEE SUMIN — Personal Portfolio

React + TypeScript + Vite. No UI/animation libraries — motion is CSS + IntersectionObserver, the HALTO slider is custom.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the production build
```

`dist/` is a static site — deploy to Netlify, Vercel, GitHub Pages, etc. (relative base, works in sub-paths).

## Editing content

| What | Where |
|---|---|
| Name, philosophy, intro, skills, email, SNS links | `src/content/site.ts` |
| HALTO copy, slide order, layouts, image names/ratios | `src/content/halto.ts` |
| HALTO images | drop files into `src/assets/halto/` — see the README there for file names |
| Colors / spacing / type tokens | `src/styles/global.css` (`:root`) |

- Images are detected automatically by file name. Missing images show a labelled placeholder (never a fake render).
- `fit: 'contain'` on an image shows it uncropped (used for product / final rendering).
- SNS links without a URL are hidden in production and shown as hints in `npm run dev`.

## Structure

```
src/
  components/
    Header/   fixed nav, active-section highlight, mobile overlay menu
    Hero/     asymmetric name composition + HALTO featured link
    About/    philosophy, intro, profile, approach, software
    Works/    HALTO intro + HaltoSlider (horizontal) + Slide layouts
    Contact/  mailto link, copy button, links, footer
    ui/       Reveal (fade/mask), SplitWords, MediaFrame, SectionHead
  content/    all text + image auto-discovery
  hooks/      useInView, useActiveSection, useReducedMotion
```

Slider input: arrow buttons, chapter tabs, progress segments, keyboard (← → Home End), mouse drag, touch swipe, horizontal trackpad. Vertical page scroll is never captured.

`_legacy/index.html` is the previous single-file draft, kept for reference only.
