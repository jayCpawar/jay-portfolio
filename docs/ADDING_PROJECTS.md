# How to Add a New Project in Under 5 Minutes

The **Project Station** reads exclusively from `src/data/projects.json`. You never need to edit React UI components or the 3D scene to add, hide, feature, or reorder projects.

## Step 1 — Add Project Media (Optional)

Create a folder inside `public/projects/` matching your project's `id`, for example:

```text
public/projects/my-unity-game/
├── cover.webp
├── screen-1.webp
└── gameplay.mp4
```

> **Tip:** Prefer `.webp` images under `300 KB` and compressed `.mp4` clips for fast loading.

## Step 2 — Add an Entry to `src/data/projects.json`

Open `src/data/projects.json` and append a new JSON object to the array:

```json
{
  "id": "my-unity-game",
  "title": "My Unity Game",
  "category": "Game Development",
  "engine": "Unity",
  "description": "Short 1–2 sentence overview of the game or application.",
  "thumbnail": "/projects/my-unity-game/cover.webp",
  "thumbnailIsPlaceholder": false,
  "technologies": ["Unity", "C#", "ScriptableObjects"],
  "features": [
    "Responsive player controller",
    "Modular wave spawner"
  ],
  "challenges": [
    "Maintaining stable frame pacing during particle bursts"
  ],
  "solutions": [
    "Implemented generic object pooling for projectiles and effects"
  ],
  "contributions": [
    "Gameplay programming, UI integration, and C# architecture"
  ],
  "futureImprovements": [
    "Optional roadmap items (hidden automatically when empty)"
  ],
  "gallery": [
    {
      "type": "image",
      "src": "/projects/my-unity-game/screen-1.webp",
      "alt": "Gameplay screenshot",
      "caption": "Core combat arena"
    }
  ],
  "demoUrl": "https://example.com/play",
  "githubUrl": "https://github.com/your-handle/my-unity-game",
  "status": "Completed",
  "featured": true,
  "visible": true,
  "sortOrder": 1
}
```

## Quick Reference for Fields

- **`visible`** (`true` | `false`): Set `false` to hide a draft project without deleting it.
- **`featured`** (`true` | `false`): Featured projects automatically appear first and display a `Featured` badge.
- **`sortOrder`** (`number`): Controls ordering among projects (`1`, `2`, `3`, ...).
- **`status`**: `"Completed"` or `"In Development"` (automatically works with the status filter).
- **`category`**: Any string (e.g., `"Game Development"`, `"Tools"`, `"Interactive 3D"`). New categories automatically appear in the filter bar!
- **Optional empty fields:** Leave `challenges`, `solutions`, `contributions`, `gallery`, `demoUrl`, or `githubUrl` empty (`[]` or `""`) and those sections will automatically stay hidden in the details panel.
- **`thumbnailIsPlaceholder`**: Set `false` once you upload a real screenshot.

## Step 3 — Verify Locally

Run `npm run build` (or `npm run dev`) and open the **Project Station** (`Projects`) to verify your new card and details panel.
