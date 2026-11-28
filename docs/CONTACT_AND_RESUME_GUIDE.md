# Updating Portfolio Content via JSON (Zero Code Edits)

Every content category has its own JSON file under `src/data/`. You can edit text, skills, experience, projects, or contact links directly without touching React or Three.js code.

## JSON Configuration Map

| Category | File | Controls |
|---|---|---|
| **Hero / Landing** | `src/data/hero.json` | Badge text, name, role, tagline, primary/secondary CTA labels, hints |
| **Navigation & Tour Order** | `src/data/navigation.json` | Brand title, sector labels/taglines, guided `Continue` tour sequence |
| **About & Education** | `src/data/profile.json` | Summary, B.Sc. IT / HSC / SSC scores, JSpiders training, NCC leadership, strengths |
| **Technical Skills** | `src/data/skills.json` | Skill categories, proficiency tags, descriptions, and practical usage |
| **Projects** | `src/data/projects.json` | Dynamic Project Station cards, media, status, visibility & order |
| **Career Timeline** | `src/data/experience.json` | Work history, education, training & leadership milestones |
| **Contact & Resume** | `src/data/contact.json` | Email, phone, LinkedIn, GitHub redirect links & resume download path |

## Updating Contact Redirects & Resume PDF

1. Place your formatted PDF resume inside `public/resume/` (for example: `public/resume/Jay_Pawar_Resume.pdf`).
2. Update `resume.fileUrl`, `resume.fileName`, and set `"isPlaceholder": false` in `src/data/contact.json`.
3. To enable direct GitHub redirection, set `"href": "https://github.com/your-handle"`, update `"value"`, and set `"isPlaceholder": false` inside the `github` entry of `src/data/contact.json`.
