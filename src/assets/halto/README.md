# HALTO images & video

Files are matched by name (images: .webp .jpg .jpeg .png .avif · video: .mp4 .webm) and appear automatically.
Slide text, order and layouts are edited in `src/content/halto.ts`.

| File                         | Slide                                         |
|------------------------------|-----------------------------------------------|
| 07-final-rendering           | 01 Final Rendering + hero thumbnail           |
| —                            | 02 Insight (72.4% chart built in code)        |
| 03-clamp-system (.webp)      | 04 Adjustable Clamp System — arrows (from the board) |
| 03-clamp-system (.mp4)       | 04 — large video between the arrows           |
| 03-clamp-system-poster       | 04 — video poster (reduced motion / loading)  |
| 06-usage-1 … 4               | 03 Usage Process (step photos cropped from the Process board) |

The video's position over the board is set by `video.box` (left / top / width in %) in `halto.ts`.
