# My Own Web

Continuous 4-stage surprise experience with one persistent background song (`audio/the-perfect-song.mp3`) hosted in a shell (`index.html`) that never reloads.

## Stages
1. `stages/word-love-code/index.html` — Particle countdown (`3, 2, 1`) and `TO MY HOWKINS FROM BHAVYA`, auto-advancing after completion.
2. `stages/97/index.html` — Birthday & Forever interactive card, advancing via `"Wanna measure my love?"`.
3. `stages/rose/index.html` — 3D blooming rose experience, advancing via `"There is a small quiz for you ❤️"`.
4. `stages/forever-cards-anniversary/index.html` — React + Vite ForeverCard anniversary timeline, quiz, and keepsake letter (final stage).

## Run Locally (Single Command)

```bash
cd romantic-journey
npm start
```

`npm start`:
1. Installs missing dependencies in `romantic-journey` and `quiz-app` if needed.
2. Builds `quiz-app` into `public/stages/forever-cards-anniversary/` if missing or stale.
3. Builds the unified static `dist/` bundle if missing or stale.
4. Starts the server on `PORT` (default `3000`, automatically falling back to the next free port) bound to `0.0.0.0` so phones on the same Wi-Fi can open the printed Network URL.

### Quick Stage Jump (Testing)
Append `?stage=1` through `?stage=4` to start directly at a stage (still requires the initial tap to unlock browser audio):
- `http://localhost:3000/?stage=3`

## Build & Deploy

```bash
npm run build
```

This builds `quiz-app` and packages everything into `dist/` using relative paths (`./`), so `dist/` can be deployed directly to Vercel, Netlify, GitHub Pages (including repository subpaths), or any static file host.

## External Network Dependencies
Each stage preserves its original CDN fonts/libraries (Google Fonts, `unpkg.com`, `cdnjs.cloudflare.com`, `cdn.tailwindcss.com`, Unsplash photos in Stage 4), which require internet access when opened in the browser.
