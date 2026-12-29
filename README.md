# Mazurka de Anshu

> *“Every panel hides a script. Every script hides a truth. Dissect manga, manhua & web novels—only the reader who sees to the end survives.”*

A personal editorial bento hub for **Anshu (`@withered_panel`)** — featuring manga, manhua, and web-novel breakdowns, voiced monologues, an interactive vinyl radio, and selected passages.

**Live Site:** [https://valse-de-anshu.github.io/Mazurka-de-Anshu-/](https://valse-de-anshu.github.io/Mazurka-de-Anshu-/)

---

## Preview

![Hero & Bento Grid](public/assets/sc/screenshot-2026-12-29_18.00.03.png)

![Cards & Audio](public/assets/sc/screenshot-2026-12-29_18.00.19.png)

![Lower Grid & Footer](public/assets/sc/screenshot-2026-12-29_18.00.35.png)

---

## Features

- **Editorial Bento Grid** with category filtering (`All`, `Watch`, `Social`, `Vibe`)
- **Interactive Vinyl Radio & Voiced Monologues** with custom audio playback and ambient soundwave indicators
- **Media Lightbox** for reading full passages and listening to tracks
- **Custom Typography** (`Vixa`, `Venice La Corla`, `Caochella`, `Velista`, `Dreaming`, `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Candlelit Velvet Aesthetic** with ambient embers and frosted-glass surfaces

---

## Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/valse-de-anshu/Mazurka-de-Anshu-.git
cd Mazurka-de-Anshu-

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Start the local dev server
npm run dev
```

Open **http://localhost:3000/** in your browser.

### Other Scripts

```bash
npm run build    # Production build to dist/
npm run preview  # Preview the production build locally
npm run lint     # Type-check with TypeScript (tsc --noEmit)
```

---

## Deploy to GitHub Pages

This project is pre-configured with `gh-pages` and `base: '/Mazurka-de-Anshu-/'` in `vite.config.ts`.

```bash
npm run deploy
```

This runs `npm run build` and pushes `dist/` to the `gh-pages` branch.

In your GitHub repository, make sure **Settings → Pages** is set to:
- **Source:** Deploy from a branch
- **Branch:** `gh-pages` / `/(root)`

---

## License

Apache-2.0 — see [LICENSE](LICENSE) for details.
