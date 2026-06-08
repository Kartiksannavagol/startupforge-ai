# StartupForge AI — Frontend

> A futuristic AI-powered SaaS landing page built with **React + Vite**.  
> Matches the full design from the project screenshots.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
startupforge-vite/
├── index.html                         # Vite entry point
├── vite.config.js                     # Vite + React plugin config
├── package.json
└── src/
    ├── main.jsx                       # React root mount
    ├── App.jsx                        # Root component, assembles all sections
    ├── index.css                      # Global CSS variables, animations, utilities
    └── components/
        ├── landing/
        │   ├── Navbar.jsx             # Fixed top nav with logo + CTA
        │   ├── Hero.jsx               # Hero section + live dashboard preview
        │   └── index.jsx              # All other landing sections:
        │       ├── LogoStrip          # Scrolling logo marquee
        │       ├── Features           # 6-card feature grid
        │       ├── LiveDemo           # Typing demo + metric reveal
        │       ├── Workflow           # 4-step workflow cards
        │       ├── Testimonials       # 3 founder testimonials
        │       ├── Pricing            # 3-tier pricing cards
        │       ├── CTA                # Gradient CTA card
        │       └── Footer             # Full 4-column footer
        └── ui/
            └── ChatWidget.jsx         # Floating chat FAB + panel
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary accent | `#7C6FFF` |
| Accent 2 | `#a78bfa` |
| Cyan | `#22d3ee` |
| Background | `#080A0F` |
| Surface 1 | `#0E1117` |
| Font | Plus Jakarta Sans (Google Fonts) |

All CSS variables are defined in `src/index.css` under `:root`.

---

## 🧩 Sections Included

| # | Section | File |
|---|---------|------|
| 1 | Navbar | `Navbar.jsx` |
| 2 | Hero + Dashboard Preview | `Hero.jsx` |
| 3 | Logo Strip (marquee) | `index.jsx → LogoStrip` |
| 4 | Features Grid | `index.jsx → Features` |
| 5 | Live Demo (typing effect) | `index.jsx → LiveDemo` |
| 6 | Workflow (4 steps) | `index.jsx → Workflow` |
| 7 | Testimonials | `index.jsx → Testimonials` |
| 8 | Pricing | `index.jsx → Pricing` |
| 9 | CTA Section | `index.jsx → CTA` |
| 10 | Footer | `index.jsx → Footer` |
| 11 | Chat Widget (FAB) | `ChatWidget.jsx` |

---

## 🔌 Connecting the Backend (FastAPI)

Create `src/services/api.js`:

```js
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function analyzeStartup(idea) {
  const res = await fetch(`${BASE}/api/ai/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idea }),
  })
  return res.json()
}
```

Add to `.env.local`:
```
VITE_API_URL=http://localhost:8000
```

---

## 📦 Adding More Pages

The project uses plain React (no router yet). To add routing:

```bash
npm install react-router-dom
```

Then wrap `App.jsx` with `<BrowserRouter>` and add `<Routes>`:

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'

<BrowserRouter>
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/dashboard/analyzer" element={<Analyzer />} />
  </Routes>
</BrowserRouter>
```

---

## 🛠 Recommended Next Steps

- [ ] Add `react-router-dom` for multi-page routing
- [ ] Build `/dashboard` page (sidebar + analytics cards)
- [ ] Build `/dashboard/startup-analyzer` with real AI API calls
- [ ] Add Zustand store (`src/store/`) for global state
- [ ] Connect FastAPI backend via `src/services/api.js`
- [ ] Add `framer-motion` for page transitions
- [ ] Add `recharts` for analytics charts

---

## 📄 License

MIT — built for portfolio and startup use.
