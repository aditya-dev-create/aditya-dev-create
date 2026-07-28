# The Enchanted Book of Us

A premium full-stack magical storybook built with Next.js, React, TypeScript, TailwindCSS, Framer Motion, React Three Fiber, Three.js, Express, Prisma, and PostgreSQL.

## Run locally

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run dev
npm run api:dev
```

## Features

- Cinematic opening, luxury cover, magical particles, 3D ambience, cursor sparkles, and living book pages.
- Dedication/preface-inspired chapter structure, searchable table of contents, bookmarks UI, vintage journal styling, sticky handwritten notes, polaroid-ready memory spaces, folded final letter, and cinematic final ending.
- Vintage cassette voice-note component with animated reels, waveform, upload control, play/pause/replay, and volume-aware global sound controls.
- Admin studio UI plus Express endpoints for authentication and content management.
- Prisma PostgreSQL schema for Users, Chapters, Pages, Photos, Videos, VoiceNotes, Bookmarks, Music, and Settings.
- Accessibility support through semantic controls, labels, keyboard-friendly buttons, and reduced-motion CSS.

## Deployment

- Deploy the Next.js app to Vercel.
- Deploy `server/index.ts` to Railway with `DATABASE_URL`, `JWT_SECRET`, and `CORS_ORIGIN` configured.
- Run `npm run prisma:migrate` during Railway release.
