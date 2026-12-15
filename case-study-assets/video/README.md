# Fieldcraft flow video

`fieldcraft-flow.mp4` (1920x1080, 19 s, H.264, no audio), `fieldcraft-flow-loop.webm` (same, fades back to the first frame so it loops) and `fieldcraft-flow-poster.png`.

Recorded from the local build (`npm run build:web`, `npx vite preview --port 4173`) with `scripts/video/record-flow.js` (Playwright, CDP screencast at 2x). The raw frames are joined with ffmpeg,. The app's waiting delays are halved inside the page, so nothing is sped up in the video. Callouts are drawn in the page, so they fade in time with the clicks. Checked in headless Chromium only.
