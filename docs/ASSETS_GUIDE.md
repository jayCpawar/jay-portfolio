# Asset Replacement & Optimization Guide

## Current Placeholder Assets

- `public/projects/match-or-clash-ball-run/cover.svg`: Stylized placeholder concept art for **Match or Clash: Ball Run** (marked with `"thumbnailIsPlaceholder": true` in `src/data/projects.json`).
- `public/resume/Jay_Pawar_Resume_Placeholder.txt`: Text placeholder until you drop in your PDF resume.

## Replacing Project Cover Artwork

1. Export 16:9 gameplay screenshots from Unity (recommended `1280x720` or `1600x900`, converted to `.webp` under `300 KB`).
2. Save your cover image to `public/projects/match-or-clash-ball-run/cover.webp`.
3. In `src/data/projects.json`, update `match-or-clash-ball-run`:
   - `"thumbnail": "/projects/match-or-clash-ball-run/cover.webp"`
   - `"thumbnailIsPlaceholder": false`
   - Optionally add extra screenshots or short gameplay `.mp4` clips to `"gallery"`.

## 3D Scene Assets

All 3D destinations (`DigitalCore`, `AboutPlanet`, `TechCore`, `ProjectStation`, `TimelineRelay`, `CommHub`) use procedural Three.js / React Three Fiber geometry with zero external `.glb` downloads, keeping bundle size and load times minimal.
