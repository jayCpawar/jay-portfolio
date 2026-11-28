# The Digital Universe — Jay Pawar Portfolio

An interactive 3D space-themed developer portfolio built for **Jay Pawar** (Unity Developer & C# Programmer) using React, TypeScript, Vite, Three.js, React Three Fiber, Drei, GSAP, Motion, and Tailwind CSS.

## Key Features

- **Interactive 3D Digital Universe:** Central Digital Core plus 5 distinct procedural 3D destinations (`About Planet`, `Technology Core`, `Project Station`, `Career Timeline`, `Communication Hub`) with smooth GSAP camera transitions, controlled `OrbitControls`, and subtle desktop mouse parallax.
- **Accessible & Intuitive Navigation:** Persistent top navigation bar, mobile bottom dock, keyboard shortcuts (`Escape` closes active views, `Home` returns to the central core), and an instant **Skip Intro** button.
- **JSON-Driven Content Architecture:** Profile, skills, projects, career timeline, and contact details live in `src/data/` JSON files, separate from UI and 3D code.
- **Dynamic Project Station:** Add, edit, feature, hide, or reorder projects in `src/data/projects.json` without modifying React components or 3D station geometry.
- **Performance & Resilience:** Lazy-loaded 3D canvas and info panels, device-tier particle & DPR scaling (desktop / tablet / mobile), `prefers-reduced-motion` support, and automatic WebGL fallback (`UniverseFallback`) so all portfolio information and resume downloads remain available even without WebGL.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4
- **3D:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation & Icons:** GSAP, `motion` (`motion/react`), `lucide-react`
- **Typography:** Self-hosted `@fontsource/space-grotesk`, `@fontsource/inter`, `@fontsource/jetbrains-mono`

## Development Commands

```powershell
# Install dependencies (if cloning fresh)
npm install

# Start local development server
npm run dev

# Run ESLint
npm run lint

# Type-check with TypeScript
npm run typecheck

# Format source files with Prettier
npm run format

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Guides & Customization

- **Add or update projects (< 5 min):** [docs/ADDING_PROJECTS.md](./docs/ADDING_PROJECTS.md)
- **Update contact links, experience & resume PDF:** [docs/CONTACT_AND_RESUME_GUIDE.md](./docs/CONTACT_AND_RESUME_GUIDE.md)
- **Replace placeholder artwork & 3D assets:** [docs/ASSETS_GUIDE.md](./docs/ASSETS_GUIDE.md)

## Deploying to Vercel

This project includes [vercel.json](./vercel.json) with SPA fallback rewrites and immutable asset caching.

1. Push this repository to GitHub.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the detected **Vite** preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Node.js Version:** `26.x` (or `24.x`)
4. Deploy — or deploy from your terminal with `npx vercel --prod`.
