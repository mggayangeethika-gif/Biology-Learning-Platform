# BioSphere – Biology Learning Platform

An offline-first React + TypeScript + Vite starter project for the seven Biology, Botany and Zoology modules specified for the Applied Sciences learning platform.

## Current build includes
- Responsive Nature & Science interface with automatic/light/dark theme setting
- Dashboard and seven-module syllabus topic map
- Topic navigation, learning objectives, key concepts, active-recall prompts
- Local topic completion and bookmarks
- Search across modules and topic titles/descriptions
- Starter MCQ practice with feedback and score tracking
- Flashcards with flip, next, previous and shuffle
- Timed MCQ practice entry point
- Descriptive statistics calculator (mean, median, sample standard deviation, minimum, maximum)
- Practical planning guides and report checklist
- Research resource links
- Study goal and local progress backup/restore (JSON)
- PWA manifest and service-worker caching foundation
- GitHub Pages Vite base path configuration

## Important academic completeness notice
This is the first working project build, not a completed academic textbook. The seven modules and their syllabus topic areas are mapped, but detailed lesson chapters, full 30-question-per-topic validated banks, all statistical procedures, interactive diagrams/animations/3D models, complete practical protocols, downloadable topic PDFs and full short-answer/structured/essay marking systems still require development and academic review. Do not treat topic overview prompts as comprehensive lecture notes. Use official module descriptors, lecturer notes and practical manuals as the authoritative course sources.

## Requirements
- Node.js 20 or newer recommended
- npm

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## GitHub Pages
1. Create a GitHub repository named `Biology-Learning-Platform` (or change `base` in `vite.config.ts` to match your repository).
2. Upload the project files to the repository root.
3. In repository Settings → Pages, choose GitHub Actions or configure a static deployment workflow.
4. Run `npm install` and `npm run build`; publish the generated `dist/` folder.
5. For a user/organization site or custom domain, adjust the Vite `base` setting accordingly.

The service worker caches the app shell and same-origin GET assets as they are requested. The automatic theme follows the device color-scheme preference; light and dark can also be selected manually. The first visit requires a connection to load the app; later visits can use cached resources. For a fully offline first visit, bundle all lesson content and assets locally and precache them in `public/sw.js`.

## Local data and privacy
Progress and bookmarks are stored in browser LocalStorage on the current device/browser. Use Download Centre → Export progress JSON to back up your data. Clearing site data can erase local progress. No account or cloud sync is included.

## Safety
Practical pages are educational planning guides only. Follow institution-approved practical manuals, risk assessments, lab SOPs and supervisor instructions. Never perform microbiological, chemical or dissection work without appropriate approval and supervision.
