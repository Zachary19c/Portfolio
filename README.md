# Kuznets Zachary C. Calleja — Anodized Ivory TemPad Portfolio

Headerless React + Vite developer portfolio inspired by Dieter Rams / Braun industrial hardware and the Loki TemPad interface.

## Local Setup (Windows `C:\portfolio`)

1. Extract `portfolio.zip` directly into `C:\` so the project lives at `C:\portfolio`.
2. Open a terminal in `C:\portfolio` and run:

```bash
npm install
npm run dev
```

3. Build for production (Vercel / Netlify / GitHub Pages):

```bash
npm run build
```

## Key Features
- **Headerless Architecture**: Razor-thin vertical left edge spine (`00–04` scroll ticks + live scroll progress + `⌘K` command palette) and compact mobile bottom dock.
- **Anodized Ivory TemPad Deck**: Interactive 2×2 wireframe modules (`PORTAL // WORK`, `KUZNETS // BIO`, `SYSTEMS // STACK`, `DIRECTORY // CV`), keyboard-accessible `ACTION LIST ////` (`1`–`4`), toggleable `MATRIX` grid, live Manila (`PHT`) clock telemetry, and direct `Resume PDF` download (`public/Kuznets_Calleja_Resume.pdf`).
- **Scroll Choreography**: 60fps `requestAnimationFrame` scroll-drawn branching timeline, kinetic stack ribbon, subtle parallax UI frames, and `IntersectionObserver` reveals.
