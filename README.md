# 14-Day Mandarin Chinese Mastery

A bilingual (Myanmar/English) 14-day Mandarin Chinese course for Myanmar speakers. Each day combines practical vocabulary, pronunciation, grammar, flashcards, dialogue, and a five-question quiz.

## Features

- 14 complete lessons with Simplified Chinese, Pinyin, Myanmar pronunciation, and English meanings
- Bilingual interface with instant Myanmar/English switching
- Light, dark, and system themes
- Daily progress tracking, streaks, quiz scores, and sequential lesson unlocks
- Text-to-speech pronunciation using the browser Web Speech API (`zh-CN`)
- Interactive flashcard decks and dialogue playback
- Downloadable PNG certificate after completing all 14 days
- Progress stored locally in the browser, no account required
- Responsive mobile-first layout

## Tech Stack

- React 18, TypeScript, Vite
- Tailwind CSS, Lucide React
- React Router
- Vitest and Testing Library

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Run TypeScript checks |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```text
src/
  components/   Shared, layout, dashboard, and lesson UI
  context/      Locale, theme, and progress providers
  data/lessons/ Curriculum content for days 1-14
  hooks/        Speech synthesis hook
  lib/          Storage, quiz, date, speech, and certificate logic
  locales/      Myanmar and English interface strings
  pages/        Dashboard, lesson, certificate, settings, and 404 pages
tests/
  unit/         Core logic and rendering smoke tests
```

## Notes

- Audio pronunciation depends on browser speech synthesis support and available Chinese voices. Chrome, Edge, and Safari generally work best.
- Progress is saved under `mandarin14.*` keys in `localStorage`.
- The certificate is generated client-side as a 2000x1414 PNG.

## Deployment

The project is a static Vite application. Run `npm run build` and deploy the `dist/` directory to any static host, such as Vercel, Netlify, or GitHub Pages.
