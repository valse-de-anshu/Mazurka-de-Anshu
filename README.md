<div align="center">

<img src="public/assets/banner-mazurka.svg" alt="Mazurka de Anshu Banner" width="100%" />

<br/>

<img src="public/assets/banner-mazurka-ornate.svg" alt="Mazurka-de-Anshu" width="680" />

### *“Every panel hides a script. Every script hides a truth. Dissect manga, manhua & web novels—only the reader who sees to the end survives.”*

<p align="center">
  <a href="https://valse-de-anshu.github.io/Mazurka-de-Anshu/"><img src="https://img.shields.io/badge/Live_Site-GitHub_Pages-8E2436?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Site"></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19"></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-C78B5E?style=for-the-badge" alt="Apache-2.0 License"></a>
</p>

A personal editorial bento hub for **Anshu (`@withered_panel`)** — featuring manga, manhua, and web-novel breakdowns, voiced monologues, an interactive vinyl radio, and selected passages.

</div>

---

## 📑 Table of Contents

- [Live Previews](#-live-previews)
- [Features](#-features)
- [Run Locally](#-run-locally)
- [Deploy to GitHub Pages](#-deploy-to-github-pages)
- [License](#-license)

---

## 🖼️ Live Previews

<div align="center">

| 🕯️ Hero & Bento Grid | 🎧 Cards & Audio |
| :---: | :---: |
| <img src="public/assets/sc/screenshot-2026-12-29_18.00.03.png" width="480" alt="Hero & Bento Grid" /> | <img src="public/assets/sc/screenshot-2026-12-29_18.00.19.png" width="480" alt="Cards & Audio" /> |

| 📜 Lower Grid & Footer |
| :---: |
| <img src="public/assets/sc/screenshot-2026-12-29_18.00.35.png" width="640" alt="Lower Grid & Footer" /> |

</div>

---

## ✨ Features

- **Editorial Bento Grid** with category filtering (`All`, `Watch`, `Social`, `Vibe`)
- **Interactive Vinyl Radio & Voiced Monologues** with custom audio playback and minimal breathing soundwave indicators
- **Media Lightbox** for reading full passages and listening to tracks
- **Custom Typography** (`Vixa`, `Venice La Corla`, `Caochella`, `Velista`, `Dreaming`, `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Candlelit Velvet Aesthetic** with ambient embers and frosted-glass surfaces

---

## 🚀 Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/valse-de-anshu/Mazurka-de-Anshu.git
cd Mazurka-de-Anshu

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

## 🌐 Deploy to GitHub Pages

This project is pre-configured with `gh-pages` and `base: '/Mazurka-de-Anshu/'` in `vite.config.ts`.

```bash
npm run deploy
```

This runs `npm run build` and pushes `dist/` to the `gh-pages` branch.

In your GitHub repository, make sure **Settings → Pages** is set to:
- **Source:** Deploy from a branch
- **Branch:** `gh-pages` / `/(root)`

---

## 📄 License

Apache-2.0 — see [LICENSE](LICENSE) for details.
