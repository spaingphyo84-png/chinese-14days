# 14-Day Mandarin Chinese Mastery — Project Specification

> A mobile-first web app that helps Myanmar speakers learn practical Mandarin Chinese in 14 days.
> No login for V1. Progress is stored in `localStorage`. Bilingual Myanmar/English interface.

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [Goals & Success Metrics](#2-goals--success-metrics)
3. [Target Users & Personas](#3-target-users--personas)
4. [Scope](#4-scope)
5. [Tech Stack](#5-tech-stack)
6. [Architecture & Folder Structure](#6-architecture--folder-structure)
7. [Routing & Page Map](#7-routing--page-map)
8. [Design System & UI/UX](#8-design-system--uiux)
9. [Bilingual UI (Myanmar/English)](#9-bilingual-ui-myanmarenglish)
10. [Theme (Light/Dark)](#10-theme-lightdark)
11. [Data Models](#11-data-models)
12. [Curriculum: 14-Day Lessons](#12-curriculum-14-day-lessons)
13. [Feature Specifications](#13-feature-specifications)
14. [localStorage & State Management](#14-localstorage--state-management)
15. [Audio: Web Speech API](#15-audio-web-speech-api)
16. [Certificate Generator](#16-certificate-generator)
17. [Accessibility](#17-accessibility)
18. [Performance](#18-performance)
19. [Error Handling & Edge Cases](#19-error-handling--edge-cases)
20. [Testing Strategy](#20-testing-strategy)
21. [Deployment](#21-deployment)
22. [Milestones](#22-milestones)
23. [Acceptance Criteria](#23-acceptance-criteria)
24. [Future Roadmap (V2+)](#24-future-roadmap-v2)
25. [Appendix A: Full Vocabulary Bank](#25-appendix-a-full-vocabulary-bank)
26. [Appendix B: Quiz Bank](#26-appendix-b-quiz-bank)
27. [Appendix C: Myanmar UI Glossary](#27-appendix-c-myanmar-ui-glossary)

---

## 1. Product Overview

**14-Day Mandarin Chinese Mastery** is a self-paced, browser-based learning application designed specifically for Myanmar speakers. It delivers a focused, practical Mandarin curriculum over 14 days. Each day contains a themed lesson with vocabulary, pronunciation guidance in Myanmar script, flashcards, a sample dialogue, text-to-speech audio (Mandarin `zh-CN`), and a 5-question quiz. Learners who complete all 14 days can generate a personalized certificate of completion.

**Core promise:** After 14 days, a learner can handle everyday situations in Mandarin — greetings, numbers, self-introduction, food ordering, shopping, directions, time, health emergencies, travel, and small talk.

**Product principles:**

- **Practical over academic** — every word and sentence is usable in real life.
- **Myanmar-first** — meanings and pronunciation are shown in Myanmar script, with English as a secondary aid.
- **Zero friction** — no login, no backend, no paywall. Open the app and start.
- **Bite-sized** — each day should take 15–25 minutes.
- **Rewarding** — visible streaks, progress rings, and a shareable certificate.

---

## 2. Goals & Success Metrics

| Goal | Metric | Target |
|---|---|---|
| Lesson completion | % of users who finish Day 1 | ≥ 80% |
| Retention | % of users who return on Day 2 | ≥ 50% |
| Full completion | % of users who finish all 14 days | ≥ 20% |
| Quiz engagement | Avg. quiz attempts per day | ≥ 1.5 |
| Audio usage | % of vocab items played at least once | ≥ 60% |
| Certificate | % of completers who generate certificate | ≥ 30% |
| Performance | Lighthouse Performance (mobile) | ≥ 90 |
| Accessibility | Lighthouse Accessibility | ≥ 95 |

---

## 3. Target Users & Personas

**Persona A — "Ko Aung", 24, Yangon, factory worker**
Wants to talk to Chinese supervisors and colleagues. Low English skills. Studies on a mid-range Android phone during commutes. Needs Myanmar text, large tap targets, and offline-tolerant behavior.

**Persona B — "Ma Thiri", 29, Mandalay, small shop owner**
Sells goods to Chinese tourists and trades with Chinese suppliers. Wants numbers, shopping, and bargaining phrases. Uses both English and Myanmar UI.

**Persona C — "Nay Lin", 21, university student**
Planning to study in China. Wants pronunciation, tones, and conversation practice. Comfortable switching to English UI and dark mode.

**Common traits:** mobile-first, intermittent connectivity, limited time, motivated by quick wins.

---

## 4. Scope

### In scope (V1)

- 14 themed lessons with vocabulary, grammar notes, dialogue, flashcards, and quizzes.
- Simplified Chinese characters + Pinyin + Myanmar meaning + Myanmar pronunciation guide.
- Web Speech API audio for words, sentences, and dialogues (`zh-CN`).
- Light/dark theme with system preference detection.
- Bilingual UI toggle (Myanmar / English).
- Progress tracking via `localStorage` (per lesson, quiz scores, streak, completed days).
- Day 14 certificate generator (downloadable PNG).
- Responsive design for mobile, tablet, and desktop.
- Fully client-side; deployable as static site.

### Out of scope (V1)

- User accounts, authentication, cloud sync.
- Backend APIs, database, server-side rendering.
- Payments or subscriptions.
- Handwriting recognition or speech-to-text grading.
- Social features, leaderboards, push notifications.
- Native mobile apps.
- Traditional Chinese characters.
- PWA/offline service worker (candidate for V1.1).

---

## 5. Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Build tool | **Vite** | Fast dev server, static build |
| Framework | **React 18+** | Function components + hooks |
| Language | **TypeScript** (strict) | No `any` in app code |
| Styling | **Tailwind CSS 3+** | Utility-first, custom theme tokens |
| Icons | **Lucide React** | Consistent icon set |
| Routing | **React Router 6+** | `BrowserRouter` + 404 fallback |
| State | **React Context + hooks** | No external state library needed |
| Persistence | **localStorage** | Versioned schema |
| Audio | **Web Speech API** (`SpeechSynthesis`) | `zh-CN` voice |
| Certificate | **HTML Canvas** | Client-side PNG export |
| Testing | **Vitest + React Testing Library** | Unit + component tests |
| E2E | **Playwright** (optional) | Smoke tests |
| Lint/Format | **ESLint + Prettier** | Enforced in CI |

**Rationale:** The stack is lightweight, fully static, and requires no server. It supports TypeScript for data integrity across a large curriculum and Tailwind for rapid, consistent theming with dark mode.

---

## 6. Architecture & Folder Structure

```text
chinese-14days/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── assets/
│   │   └── certificate-bg.png
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileNav.tsx
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── ProgressRing.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── LanguageToggle.tsx
│   │   ├── lesson/
│   │   │   ├── LessonHeader.tsx
│   │   │   ├── ObjectiveCard.tsx
│   │   │   ├── GrammarNote.tsx
│   │   │   ├── VocabularyList.tsx
│   │   │   ├── VocabularyCard.tsx
│   │   │   ├── FlashcardDeck.tsx
│   │   │   ├── Flashcard.tsx
│   │   │   ├── Dialogue.tsx
│   │   │   ├── DialogueLine.tsx
│   │   │   ├── Quiz.tsx
│   │   │   ├── QuizQuestion.tsx
│   │   │   ├── QuizResult.tsx
│   │   │   └── SpeakButton.tsx
│   │   ├── dashboard/
│   │   │   ├── DayCard.tsx
│   │   │   ├── DayGrid.tsx
│   │   │   ├── StreakCard.tsx
│   │   │   ├── ContinueCard.tsx
│   │   │   └── OverallProgress.tsx
│   │   ├── certificate/
│   │   │   ├── CertificateForm.tsx
│   │   │   ├── CertificatePreview.tsx
│   │   │   └── CertificateCanvas.tsx
│   │   └── settings/
│   │       ├── SettingsPanel.tsx
│   │       └── ResetProgressDialog.tsx
│   ├── context/
│   │   ├── ProgressContext.tsx
│   │   ├── ThemeContext.tsx
│   │   └── LocaleContext.tsx
│   ├── data/
│   │   ├── lessons/
│   │   │   ├── index.ts
│   │   │   ├── day01.ts
│   │   │   ├── day02.ts
│   │   │   └── ... day14.ts
│   │   └── types.ts
│   ├── hooks/
│   │   ├── useLocalStorage.ts
│   │   ├── useSpeech.ts
│   │   ├── useTheme.ts
│   │   ├── useLocale.ts
│   │   ├── useProgress.ts
│   │   ├── useCountdown.ts
│   │   └── useMediaQuery.ts
│   ├── lib/
│   │   ├── storage.ts
│   │   ├── speech.ts
│   │   ├── certificate.ts
│   │   ├── quiz.ts
│   │   ├── date.ts
│   │   ├── cn.ts
│   │   └── constants.ts
│   ├── locales/
│   │   ├── en.ts
│   │   └── my.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── LessonPage.tsx
│   │   ├── CertificatePage.tsx
│   │   ├── SettingsPage.tsx
│   │   └── NotFoundPage.tsx
│   └── types/
│       └── index.ts
├── tests/
│   ├── unit/
│   └── e2e/
├── index.html
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
├── .eslintrc.cjs
├── .prettierrc
├── package.json
└── PROJECT_SPEC.md
```

### Architecture principles

- **Data-driven curriculum** — lessons are typed data files, not hand-coded pages. One reusable `LessonPage` renders all 14 days.
- **Single source of truth for progress** — `ProgressContext` wraps `localStorage` and exposes derived values.
- **Pure helpers in `lib/`** — speech, certificate, quiz scoring, and storage logic are testable without React.
- **No backend** — all persistence is local; the app is a static bundle.
- **Composition over configuration** — small reusable components, no premature abstractions.

### Data flow

```text
lessons/*.ts ──▶ LessonPage ──▶ components
                      │
                      ▼
                ProgressContext ◀──▶ localStorage
                      │
                      ▼
          HomePage / CertificatePage (derived state)
```

---

## 7. Routing & Page Map

| Route | Page | Description |
|---|---|---|
| `/` | `HomePage` | Dashboard: hero, overall progress, streak, 14-day grid, continue button |
| `/day/:day` | `LessonPage` | Day lesson (1–14). Invalid day → 404. |
| `/certificate` | `CertificatePage` | Locked unless all 14 days completed; form + preview + download |
| `/settings` | `SettingsPage` | Theme, language, reset progress, about |
| `*` | `NotFoundPage` | Friendly 404 with link home |

**Navigation rules:**

- Day N is **unlocked** if Day N−1 is completed, or if N = 1. (Optional "free explore" toggle in settings to unlock all.)
- Completing a lesson requires finishing the quiz (any score) or explicitly marking it complete.
- Certificate route shows a locked state with progress if not all days are complete.

---

## 8. Design System & UI/UX

### Brand & mood

Friendly, calm, confidence-building. Chinese red as the accent (cultural cue) balanced with warm neutrals and a jade green for success. Rounded, soft surfaces; generous whitespace; playful but not childish.

### Color tokens

Define semantic tokens in Tailwind and CSS variables so light/dark swap cleanly.

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--bg` | `#FAF7F2` | `#0F1115` | App background |
| `--surface` | `#FFFFFF` | `#171A21` | Cards |
| `--surface-2` | `#F3EEE7` | `#1F232C` | Subtle panels |
| `--text` | `#1C1A17` | `#F5F2EC` | Primary text |
| `--text-muted` | `#6B635A` | `#A6A093` | Secondary text |
| `--border` | `#E7DFD4` | `#2A2F3A` | Dividers |
| `--primary` | `#C8102E` | `#FF4D63` | Chinese red accent |
| `--primary-foreground` | `#FFFFFF` | `#1A0A0D` | On-primary text |
| `--success` | `#1F9D6B` | `#3DDC97` | Correct / complete |
| `--warning` | `#D9822B` | `#F5A623` | Streak / caution |
| `--danger` | `#C0392B` | `#FF6B5E` | Errors / destructive |
| `--focus` | `#2563EB` | `#7AA2FF` | Focus ring |

### Typography

| Role | Font | Notes |
|---|---|---|
| UI (English) | **Inter** | Fallback `system-ui` |
| UI (Myanmar) | **Noto Sans Myanmar** | Critical for legibility |
| Chinese | **Noto Sans SC** | Simplified Chinese |
| Pinyin | Inter / Noto Sans | Tone marks must render |

```css
font-family:
  "Inter", "Noto Sans Myanmar", "Noto Sans SC", system-ui, sans-serif;
```

Type scale (rem): `xs .75`, `sm .875`, `base 1`, `lg 1.125`, `xl 1.25`, `2xl 1.5`, `3xl 1.875`, `4xl 2.25`. Line height ≥ 1.6 for Myanmar script.

### Spacing, radius, elevation

- Spacing scale: 4px base (`1=4, 2=8, 3=12, 4=16, 6=24, 8=32, 12=48`).
- Radius: `sm 8px`, `md 12px`, `lg 16px`, `xl 24px`, `full 9999px`.
- Shadows: `sm`, `md` for cards; avoid heavy shadows in dark mode (use borders instead).

### Motion

- 150–250ms transitions for hover/focus and theme changes.
- Flashcard flip: 3D CSS transform, 400ms.
- Progress ring animates on value change.
- Respect `prefers-reduced-motion`: disable flips/confetti, keep instantaneous state changes.

### Layout

- Mobile-first, max content width `1024px` (dashboard) / `760px` (lesson reading).
- Sticky header with logo, streak, theme toggle, language toggle.
- Bottom mobile nav (Home, Lessons, Certificate, Settings) on `< md`.
- 44×44px minimum tap targets.

### Key screens

**Home / Dashboard**
- Hero: "Learn Mandarin in 14 days" (bilingual), primary CTA "Continue Day N".
- Overall progress ring + "X of 14 days complete".
- Streak card with flame icon and current/best streak.
- 14 `DayCard`s in a responsive grid (1/2/3 columns). Each card: day number, title (both languages), topic icon, status (locked / in progress / complete), quiz score badge.
- Completion celebration when a day is finished.

**Lesson page**
- Breadcrumb + day progress.
- Objective card ("By the end of today you can…").
- Vocabulary list with speak buttons.
- Grammar note (one key pattern).
- Flashcards (flip to reveal meaning; "Know it" / "Review").
- Dialogue with speaker names, Chinese, Pinyin, Myanmar, and per-line play.
- Quiz (5 questions), immediate feedback, final score, retry.
- "Mark Day Complete" / auto-complete on quiz finish.
- Prev/Next day navigation.

**Certificate page**
- If locked: progress summary + CTA to continue.
- If unlocked: name input, preview, "Download PNG", optional "Share" (if `navigator.share`).

**Settings**
- Theme: Light / Dark / System (segmented control).
- Language: မြန်မာ / English.
- Reset progress (double confirmation).
- About, version, data disclaimer.

---

## 9. Bilingual UI (Myanmar/English)

### Behavior

- A single `LocaleContext` holds `locale: 'my' | 'en'`.
- All UI strings come from `src/locales/{my,en}.ts`.
- Default locale: **Myanmar** (`my`); persisted in `localStorage`.
- Toggle in header and settings; instant switch without reload.
- **Curriculum content is always bilingual per item** (Chinese + Pinyin + Myanmar meaning + Myanmar pronunciation + English meaning). The UI locale affects chrome (buttons, labels, instructions), not the learning data.
- Show English meaning as secondary text under Myanmar meaning.
- Pinyin tone marks always visible (with option in settings to hide Pinyin for self-testing — V1.1 nice-to-have).

### Locale file shape

```ts
export const en = {
  appName: "14-Day Mandarin Mastery",
  nav: { home: "Home", lessons: "Lessons", certificate: "Certificate", settings: "Settings" },
  home: {
    heroTitle: "Learn Mandarin in 14 days",
    heroSubtitle: "Practical Chinese for everyday life in Myanmar.",
    continue: "Continue Day {day}",
    overallProgress: "{done} of 14 days complete",
    streak: "Day streak",
  },
  lesson: {
    objective: "Today's goal",
    vocabulary: "Vocabulary",
    flashcards: "Flashcards",
    dialogue: "Dialogue",
    quiz: "Daily quiz",
    markComplete: "Mark day complete",
    nextDay: "Next day",
    prevDay: "Previous day",
  },
  quiz: { correct: "Correct!", wrong: "Not quite", retry: "Try again", score: "You scored {score}/5" },
  certificate: {
    title: "Certificate of Completion",
    namePlaceholder: "Your name",
    download: "Download certificate",
    locked: "Complete all 14 days to unlock your certificate.",
  },
  settings: { theme: "Theme", language: "Language", reset: "Reset progress", about: "About" },
} as const;
```

`my.ts` mirrors the same keys with Myanmar translations (see Appendix C). Use a typed `Dictionary` interface to guarantee key parity at compile time.

### Myanmar typography rules

- Use `Noto Sans Myanmar` everywhere Myanmar text appears.
- Line height ≥ 1.6; avoid tight letter-spacing.
- Never uppercase-translate Myanmar text.
- Ensure Zawgyi is **not** required — content is Unicode-compliant. Add a note in settings if rendering appears broken.

---

## 10. Theme (Light/Dark)

- `ThemeContext` with `theme: 'light' | 'dark' | 'system'`.
- Persist choice under `mandarin14.theme`.
- Apply `dark` class on `<html>`; Tailwind `darkMode: 'class'`.
- **System mode** listens to `prefers-color-scheme` and updates live.
- Respect `prefers-reduced-motion` for transitions.
- Inline script in `index.html` sets the theme class before paint to prevent flash (FOUC).
- Theme toggle cycles Light → Dark → System with a Lucide icon (`Sun`, `Moon`, `Monitor`) and a toast confirming the mode.

---

## 11. Data Models

```ts
// src/data/types.ts

export type Locale = "my" | "en";
export type ThemeMode = "light" | "dark" | "system";
export type DayStatus = "locked" | "available" | "in-progress" | "complete";

export interface Bilingual {
  my: string;   // Myanmar text
  en: string;   // English text
}

export interface VocabItem {
  id: string;              // stable id, e.g. "d01-v01"
  hanzi: string;           // 你好
  pinyin: string;          // nǐ hǎo
  meaning: Bilingual;      // { my: "မင်္ဂလာပါ", en: "hello" }
  pronunciationMy: string; // Myanmar phonetic guide, e.g. "နီဟောင်"
  partOfSpeech?: string;   // "greeting" | "noun" | "verb" ...
  example?: { hanzi: string; pinyin: string; meaning: Bilingual };
}

export interface DialogueLine {
  speaker: Bilingual;
  hanzi: string;
  pinyin: string;
  meaning: Bilingual;
}

export interface GrammarNote {
  title: Bilingual;
  explanation: Bilingual;
  pattern: string;         // e.g. "我叫 + [name]"
  examples: Array<{ hanzi: string; pinyin: string; meaning: Bilingual }>;
}

export type QuizType = "multiple-choice" | "listen-select" | "match-meaning";

export interface QuizQuestion {
  id: string;
  type: QuizType;
  prompt: Bilingual;                 // question text shown
  audioText?: string;                // Hanzi to speak for listen questions
  choices: Array<{ id: string; label: string }>;
  correctChoiceId: string;
  explanation?: Bilingual;
}

export interface Lesson {
  day: number;                       // 1..14
  slug: string;                      // "greetings"
  title: Bilingual;
  subtitle: Bilingual;
  icon: string;                      // Lucide icon name key
  estimatedMinutes: number;
  objective: Bilingual;
  vocabulary: VocabItem[];
  grammar: GrammarNote[];
  dialogue: {
    title: Bilingual;
    setting: Bilingual;
    lines: DialogueLine[];
  };
  flashcards: string[];              // VocabItem ids included in the deck
  quiz: QuizQuestion[];              // exactly 5 in V1
}

export interface DayProgress {
  day: number;
  status: DayStatus;
  bestQuizScore: number;             // 0..5
  quizAttempts: number;
  flashcardsSeen: number;
  completedAt?: string;              // ISO timestamp
  lastVisitedAt?: string;
}

export interface ProgressState {
  version: 1;
  completedDays: number[];
  days: Record<number, DayProgress>;
  streak: {
    current: number;
    best: number;
    lastActiveDate?: string;         // YYYY-MM-DD local
  };
  totalQuizCorrect: number;
  totalQuizAnswered: number;
  certificate: {
    unlocked: boolean;
    learnerName?: string;
    issuedAt?: string;
    certificateId?: string;          // short human-readable code
  };
  settings: {
    locale: Locale;
    theme: ThemeMode;
    freeExplore: boolean;            // unlock all days
  };
  createdAt: string;
  updatedAt: string;
}
```

**Curriculum type invariants** (enforced with a runtime validator in dev):

- Each lesson has exactly 5 quiz questions.
- Every quiz `correctChoiceId` exists in `choices`.
- Every `flashcards` id references a `vocabulary` item.
- Day numbers are unique and cover 1..14.
- All `Bilingual` fields are non-empty in both languages.

---

## 12. Curriculum: 14-Day Lessons

Each day follows the same template: **Goal → Vocabulary (8–12 items) → Grammar pattern → Flashcard deck → Dialogue (6–8 lines) → 5-question quiz.** The full vocabulary bank lives in [Appendix A](#25-appendix-a-full-vocabulary-bank); quiz samples in [Appendix B](#26-appendix-b-quiz-bank).

### Day 1 — Greetings & Essentials · 问候
- **Goal:** Greet, thank, apologize, and say goodbye politely.
- **Key pattern:** `你好！` / `谢谢！`
- **Dialogue:** Two people meeting for the first time.
- **Quiz focus:** Matching greetings to situations.

### Day 2 — Numbers & Money · 数字
- **Goal:** Count 0–1000, understand prices, and say phone numbers.
- **Key pattern:** `[number] + 块` for money; `多少钱？` for "how much?"
- **Dialogue:** Asking the price of an item.
- **Quiz focus:** Number recognition and price listening.

### Day 3 — Introducing Yourself · 自我介绍
- **Goal:** State your name, nationality, and job.
- **Key pattern:** `我叫 + [name]`; `我是 + [nationality/job]`.
- **Dialogue:** Self-introduction at a language exchange.
- **Quiz focus:** Choosing the right pronoun and word order.

### Day 4 — Family & People · 家人
- **Goal:** Talk about family members and friends.
- **Key pattern:** `我有 + [number] + [measure word] + [person]`.
- **Dialogue:** Showing a family photo.
- **Quiz focus:** Kinship terms (older/younger siblings distinction).

### Day 5 — Food & Drink · 饮食
- **Goal:** Order food and drinks, ask for the menu, say what you want.
- **Key pattern:** `我要 + [item]`; `好吃！`
- **Dialogue:** Ordering at a small restaurant.
- **Quiz focus:** Food vocabulary and polite ordering.

### Day 6 — Shopping & Bargaining · 购物
- **Goal:** Ask prices, compare, and bargain politely.
- **Key pattern:** `太贵了，可以便宜一点吗？`
- **Dialogue:** Bargaining at a market stall.
- **Quiz focus:** Price expressions and bargaining phrases.

### Day 7 — Directions & Transport · 问路交通
- **Goal:** Ask where places are and take a taxi or bus.
- **Key pattern:** `[place] 在哪里？`; `怎么去……？`
- **Dialogue:** Asking a taxi driver to go to the train station.
- **Quiz focus:** Left/right/straight and transport terms.

### Day 8 — Time, Days & Dates · 时间
- **Goal:** Tell time, name days of the week, and talk about dates.
- **Key pattern:** `现在几点？`; `[day] + [date]`.
- **Dialogue:** Making an appointment.
- **Quiz focus:** Clock times and weekday order.

### Day 9 — Daily Routine · 日常
- **Goal:** Describe a normal day from morning to night.
- **Key pattern:** `我每天 + [verb]`; time + verb order.
- **Dialogue:** Comparing two people's daily schedules.
- **Quiz focus:** Sequencing and routine verbs.

### Day 10 — Weather & Seasons · 天气
- **Goal:** Describe weather and seasons, and make small talk about it.
- **Key pattern:** `今天天气 + [adjective]`; `下雨了`.
- **Dialogue:** Chatting about the weather before going out.
- **Quiz focus:** Weather adjectives and season names.

### Day 11 — Health & Emergencies · 健康
- **Goal:** Say you are sick, describe symptoms, ask for help, call for emergency help.
- **Key pattern:** `我 + [body part] + 疼`; `我需要帮助`.
- **Dialogue:** At a pharmacy / clinic.
- **Quiz focus:** Symptoms and emergency phrases.

### Day 12 — Travel & Hotel · 旅行
- **Goal:** Book a room, use the airport, ask for the bathroom, exchange money.
- **Key pattern:** `我要预订 + [item]`; `[place] 在哪儿？`
- **Dialogue:** Checking into a hotel.
- **Quiz focus:** Travel nouns and polite requests.

### Day 13 — Work, Study & Hobbies · 工作爱好
- **Goal:** Talk about your job, studies, and free-time hobbies.
- **Key pattern:** `我喜欢 + [activity]`; `我在 + [place] + 工作`.
- **Dialogue:** Small talk with a new colleague.
- **Quiz focus:** Hobby verbs and workplace vocabulary.

### Day 14 — Review & Real-Life Conversation · 复习
- **Goal:** Consolidate all 14 days; hold a short real-life conversation; unlock the certificate.
- **Key pattern:** Review of core sentence patterns.
- **Dialogue:** A full mixed-topic conversation (greeting → self-intro → food → directions → goodbye).
- **Quiz focus:** Cumulative review; passing unlocks the certificate.
- **Reward:** Certificate generator with the learner's name, date, and certificate ID.

### Lesson content authoring rules

1. Use **Simplified Chinese** only.
2. Pinyin uses tone marks (not numbers).
3. Myanmar meaning must be natural, not literal word-for-word when idiom differs.
4. Pronunciation guides use Myanmar script approximations, clearly labeled "approximate".
5. Dialogues are 6–8 short lines, realistic, and reuse that day's vocabulary.
6. Each lesson teaches **one** grammar pattern, explained simply with 2–3 examples.
7. Quiz questions must be solvable from that day's content only.
8. Avoid culturally sensitive or politically loaded examples.

---

## 13. Feature Specifications

### 13.1 Dashboard

- Shows overall progress as a ring (`completedDays.length / 14`).
- "Continue" targets the first incomplete unlocked day.
- Locked days are visually dimmed with a lock icon and a tooltip explaining prerequisites.
- Day cards show status, best quiz score (e.g., `4/5`), and estimated minutes.
- Streak: increments once per calendar day when the user completes ≥1 lesson or quiz; uses local date; resets on a missed day. Best streak retained.
- Empty/zero state: encouraging copy and a prominent "Start Day 1" CTA.

### 13.2 Lesson flow

1. **Objective** — what the learner can do by the end.
2. **Vocabulary** — list with Hanzi, Pinyin, Myanmar meaning, pronunciation, English, and speak button.
3. **Grammar** — pattern card with examples and play buttons.
4. **Flashcards** — flip cards; "Know it" and "Review" controls; progress counter; shuffle; optional replay-all.
5. **Dialogue** — speaker-labeled lines; play individual lines and "Play all"; toggle to hide Myanmar for self-testing.
6. **Quiz** — 5 questions, one at a time, instant feedback, progress bar. Final result screen with score, retry, and "Mark day complete".
7. **Completion** — confetti (unless reduced motion), updated streak, next-day CTA, optional certificate nudge if Day 14.

**Completion rule:** A day is `complete` when the quiz is submitted (any score) **and** at least one flashcard was reviewed. Provide a "Mark complete without quiz" escape hatch in settings for accessibility.

### 13.3 Flashcards

- Deck built from `flashcards` ids.
- Front: Hanzi + Pinyin + speaker button. Back: Myanmar meaning + English + pronunciation guide.
- Controls: flip (click/space/enter), "Know it" (advance + increment seen), "Review" (re-queue at end).
- Keyboard: `Space`/`Enter` flip, `1` know, `2` review, arrows navigate.
- No grading is stored beyond `flashcardsSeen` in V1 (spaced repetition is V2).
- Deck resets each session; a short summary appears at the end.

### 13.4 Dialogue

- Each line: speaker avatar/initial, Hanzi, Pinyin, Myanmar, English, play button.
- "Play all" speaks lines sequentially with a short pause; a stop button cancels.
- Highlight the currently spoken line.
- Graceful degradation if TTS unavailable (hide play controls, show notice).

### 13.5 Quiz

- Exactly 5 questions per day.
- Question types (mix per lesson): `multiple-choice` (Hanzi → meaning, or Pinyin → Hanzi), `listen-select` (play audio, choose meaning/character), `match-meaning` (choose Myanmar meaning).
- One question at a time; answer selection locks, shows correct/incorrect + explanation, then "Next".
- Score = number correct; stored as `bestQuizScore`.
- Retry resets the quiz run (attempts increment; best score retained).
- Passing threshold for "quiz passed" badge: 4/5. Completion does not require passing (reduces frustration) but the certificate note shows best scores.
- Accessibility: choices are radio buttons; feedback via `aria-live="polite"`.

### 13.6 Progress & streaks

- Completing a day adds it to `completedDays` (idempotent).
- Streak updates on first meaningful action of a new local day (quiz submitted or lesson marked complete).
- `lastActiveDate` stored as local `YYYY-MM-DD`; compare using local date helpers (not UTC) to avoid timezone bugs.
- Show a subtle "streak lost" message if the user returns after a gap.

### 13.7 Settings

- Theme and language controls (see §9, §10).
- **Free explore** toggle: unlocks all days for browsing (progress still tracks real completion).
- **Reset progress**: modal requiring typed confirmation (`RESET`), clears app keys only.
- About: version, "all data stays in your browser", credits, font licenses.

---

## 14. localStorage & State Management

### Keys

| Key | Contents |
|---|---|
| `mandarin14.progress.v1` | `ProgressState` JSON |
| `mandarin14.theme` | `"light" \| "dark" \| "system"` |
| `mandarin14.locale` | `"my" \| "en"` |

Use a single namespaced prefix `mandarin14.` for all keys.

### Storage wrapper

```ts
// src/lib/storage.ts
const PREFIX = "mandarin14.";

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch (err) {
    // QuotaExceededError or private-mode failure — fail soft
    console.warn("Unable to persist progress", err);
  }
}
```

### Versioning & migration

- Current schema `version: 1`.
- On load, if `version` is missing or unknown, merge stored data onto defaults with a safe migration function.
- Never throw on corrupt JSON — fall back to defaults and show a one-time toast ("We couldn't read saved progress; starting fresh").
- State updates are debounced (200ms) before writing to avoid excessive writes during rapid interactions.

### ProgressContext API

```ts
interface ProgressContextValue {
  progress: ProgressState;
  getDayStatus: (day: number) => DayStatus;
  isUnlocked: (day: number) => boolean;
  completeLesson: (day: number, quizScore: number) => void;
  recordQuizAttempt: (day: number, score: number) => void;
  recordFlashcardSeen: (day: number) => void;
  markFlashcardReviewed: (day: number) => void;
  setLearnerName: (name: string) => void;
  issueCertificate: () => void;
  resetProgress: () => void;
  updateSettings: (patch: Partial<ProgressState["settings"]>) => void;
}
```

- Persist on every reducer commit (debounced).
- Derived selectors are pure and memoized.
- Multiple tabs: listen to the `storage` event to keep tabs in sync (best-effort).

---

## 15. Audio: Web Speech API

### Requirements

- Speak Simplified Chinese with a `zh-CN` voice.
- Buttons: vocabulary items, grammar examples, dialogue lines, "play all", listen-quiz prompts.
- Rate ~0.9 for clarity; pitch 1.0.
- Cancel any ongoing utterance before starting a new one (avoid overlap).
- Detect support (`"speechSynthesis" in window`) and voice availability (`zh` voice). If none, hide/disable audio and show a gentle notice.
- Voices load asynchronously — subscribe to `voiceschanged`.

### Implementation sketch

```ts
// src/lib/speech.ts
export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function pickChineseVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return (
    voices.find((v) => v.lang === "zh-CN") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("zh")) ??
    null
  );
}

export function speak(text: string, opts: { rate?: number; onEnd?: () => void } = {}) {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  u.rate = opts.rate ?? 0.9;
  u.pitch = 1;
  const voice = pickChineseVoice(window.speechSynthesis.getVoices());
  if (voice) u.voice = voice;
  u.onend = () => opts.onEnd?.();
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}
```

### `useSpeech` hook

- Exposes `{ supported, speaking, speak, stop, playSequence }`.
- `playSequence(lines, onLine)` speaks lines in order using `onend` chaining; supports cancellation.
- Cleans up on unmount (`stopSpeaking`).
- Handles mobile autoplay quirks: speech must be triggered by a user gesture — all audio starts from a button tap.

### Fallback UX

- If unsupported: buttons render disabled with tooltip "Audio not supported in this browser", and a dismissible banner explains the limitation.
- Never block lesson progress on audio availability.

---

## 16. Certificate Generator

### Unlock rules

- Unlocked only when `completedDays` contains all 14 days.
- Day 14 completion triggers a celebration and unlocks the certificate route.
- Free-explore mode does **not** unlock the certificate.

### Flow

1. Learner enters their name (Myanmar or English; required, trimmed, max 40 chars).
2. Live preview updates (responsive canvas scaled to container).
3. "Download PNG" renders at high resolution (e.g., 2000×1414, A4 landscape ratio) and triggers download.
4. Optional "Share" uses `navigator.share` with the PNG blob when available.
5. Certificate data persisted: `learnerName`, `issuedAt`, generated `certificateId`.

### Certificate ID

```ts
// e.g. "M14-2026-7F3K9Q"
function generateCertificateId(): string {
  const y = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `M14-${y}-${rand}`;
}
```

### Visual design

- Landscape card with a decorative border (Chinese red + gold), subtle pattern background.
- Title (English + Myanmar): "Certificate of Completion / သင်တန်းပြီးဆုံးကြောင်း လက်မှတ်".
- "This certifies that **[Name]** has successfully completed the 14-Day Mandarin Chinese Mastery program."
- Myanmar subtitle line.
- Date, certificate ID, app name, and a small seal/emblem.
- Fonts: Noto Sans SC (title accent), Inter (body), Noto Sans Myanmar (Myanmar text). Ensure fonts are loaded before drawing (use `document.fonts.ready`).

### Rendering approach

- Render with Canvas 2D for reliable PNG export (no third-party deps required).
- Draw at 2× scale for retina sharpness.
- Provide a DOM-based preview fallback if canvas context fails.
- Download via `canvas.toBlob` → object URL → temporary `<a download>`.
- Filename: `Mandarin14-Certificate-{Name}.png` (sanitized).

### Edge cases

- Empty name → disable download and show inline error.
- Very long name → shrink font to fit or wrap; never overflow the card.
- Myanmar glyph shaping: verify canvas renders Noto Sans Myanmar correctly; if not, draw the Myanmar line via a hidden DOM overlay strategy or reduce reliance on canvas text shaping (test on Chrome, Firefox, Safari, Android).
- Print-friendly styling as a bonus (`@media print`).

---

## 17. Accessibility

- **Target:** WCAG 2.1 AA.
- Semantic HTML: landmarks (`header`, `nav`, `main`, `footer`), `h1`–`h3` hierarchy.
- All interactive elements keyboard-reachable with visible focus ring (`--focus`).
- `aria-label` on icon-only buttons (theme, language, speak).
- Quiz uses radio groups with `fieldset`/`legend`; feedback via `aria-live="polite"`.
- Flashcard flip announced via `aria-live` and `aria-pressed` state.
- Color contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text; verify both themes.
- Do not rely on color alone — pair with icons/text (correct/incorrect, locked).
- Respect `prefers-reduced-motion`.
- Support browser zoom to 200% without loss of function.
- Provide text alternatives for audio content (all spoken text is visible on screen).
- Language attributes: `lang="my"` for Myanmar text, `lang="zh-CN"` for Chinese, `lang="en"` for English to aid screen readers.

---

## 18. Performance

- Target initial JS bundle < 250 KB gzipped (excluding fonts).
- Route-level code splitting with `React.lazy` + `Suspense` for lesson, certificate, and settings pages.
- Self-host fonts with `font-display: swap`; subset where possible (Noto Sans SC is large — load only used weights/charsets or use system CJK fallback).
- Lazy-load the certificate canvas module only when the certificate page opens.
- Memoize heavy lists (`React.memo`, `useMemo`) where profiling shows need.
- Preload the Day 1 lesson module for instant start.
- Images: SVG icons (Lucide), optimized certificate background.
- Use CSS transitions (GPU-friendly transforms); avoid layout thrash.
- Debounce localStorage writes.

---

## 19. Error Handling & Edge Cases

| Scenario | Handling |
|---|---|
| Corrupt localStorage | Fall back to defaults, toast notice, keep corrupt value under `mandarin14.progress.corrupt` for debugging |
| Storage unavailable (private mode / quota) | In-memory state still works; banner: "Progress won't be saved in this browser" |
| TTS unsupported / no `zh` voice | Disable audio controls, show notice, never block learning |
| Invalid route/day param | Render 404 / redirect to dashboard |
| Certificate before completion | Show locked state with progress; no form access |
| Name empty/whitespace | Inline validation, disable download |
| Multiple tabs | Sync via `storage` event (best-effort); avoid clobbering newer data by comparing `updatedAt` |
| User clears site data | Expected; app starts fresh with an explanatory empty state |
| Date/timezone changes | Streak uses local date strings computed at action time; guard against invalid dates |
| Reduced motion / no canvas support | Disable animations; DOM fallback preview for certificate |

---

## 20. Testing Strategy

### Unit (Vitest)

- `storage.ts`: read/write, corrupt JSON fallback, quota failure.
- `quiz.ts`: scoring, best-score retention, attempt counting.
- `date.ts`: streak increment/reset across days and timezones.
- `certificate.ts`: ID generation, filename sanitization, unlock logic.
- Curriculum validator: all invariants from §11.

### Component (React Testing Library)

- `FlashcardDeck`: flip, know/review, keyboard controls.
- `Quiz`: select → feedback → next → result; retry.
- `ProgressContext`: completing lessons updates derived status/unlock.
- `ThemeToggle` / `LanguageToggle`: persistence and DOM effects.
- `CertificateForm`: validation and download enablement.

### E2E (Playwright, optional)

- Complete Day 1 → progress persists after reload.
- Locked day is inaccessible until prerequisite complete.
- Complete all days (seed localStorage) → certificate unlocks → download works.
- Theme/locale persist across reload.
- Responsive smoke at 375px, 768px, 1280px.

### Manual QA checklist

- Chrome, Firefox, Safari (desktop), Chrome Android, Safari iOS.
- Myanmar glyph rendering, Pinyin tone marks, Chinese glyphs.
- TTS voice availability per browser/OS.
- Light/dark contrast.
- Keyboard-only navigation.
- Certificate PNG quality and correct name.

### CI

- `npm run lint`, `npm run typecheck`, `npm run test` on every PR.
- Build must succeed; fail on TypeScript errors or lint errors.

---

## 21. Deployment

- **Static hosting:** Vercel, Netlify, GitHub Pages, or Cloudflare Pages.
- Build: `npm run build` → `dist/`.
- SPA fallback rewrite all routes to `index.html`.
- Environment: none required (fully client-side).
- Cache headers: hashed assets immutable; `index.html` no-cache.
- Set `<html lang="en">` with per-content `lang` attributes.
- Add Open Graph/Twitter meta and a favicon.
- Optional analytics: privacy-friendly, aggregate-only, no PII, disclosed in settings.

---

## 22. Milestones

| Phase | Deliverable | Est. |
|---|---|---|
| 0. Setup | Vite + React + TS + Tailwind + ESLint/Prettier, theme tokens, fonts | 0.5 day |
| 1. Shell | Routing, AppShell, header/nav, theme + locale toggles, contexts | 1 day |
| 2. Data | Types, validator, storage wrapper, Day 1–3 content | 1.5 days |
| 3. Lesson UX | Vocabulary, flashcards, dialogue, TTS, quiz engine | 2.5 days |
| 4. Dashboard | Day grid, progress ring, streak, continue logic | 1 day |
| 5. Content | All 14 lessons authored + validated | 2–3 days |
| 6. Certificate | Canvas generator, form, download, unlock | 1 day |
| 7. Polish | Accessibility, responsive QA, performance, edge cases | 1.5 days |
| 8. Test & Ship | Unit/component tests, CI, deploy | 1 day |

**Total:** ~12–13 working days.

---

## 23. Acceptance Criteria

A V1 release is accepted when:

- [ ] App runs from `npm install && npm run dev` with no console errors.
- [ ] `npm run build`, `npm run lint`, `npm run typecheck`, and `npm run test` all pass.
- [ ] All 14 lessons render with: objective, ≥8 vocabulary items, grammar note, flashcards, dialogue, and exactly 5 quiz questions.
- [ ] Every vocabulary item shows Simplified Chinese, Pinyin, Myanmar meaning, Myanmar pronunciation, and English meaning.
- [ ] Audio buttons speak `zh-CN` where supported and degrade gracefully where not.
- [ ] Progress persists across reloads via localStorage; corrupt data falls back safely.
- [ ] Day unlocking respects prerequisites; free-explore toggle works.
- [ ] Quiz scores, attempts, and best score are tracked and displayed.
- [ ] Streak increments/resets correctly by local date.
- [ ] Light/dark/system themes work and persist; no flash on load.
- [ ] Myanmar/English UI toggle works and persists; all chrome strings translated.
- [ ] Certificate is locked until all 14 days are complete; then requires a name and downloads a correct PNG containing the name, date, and ID.
- [ ] Responsive at 375px, 768px, 1024px+; tap targets ≥44px.
- [ ] Keyboard-only operation of lessons, quizzes, flashcards, and toggles.
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90.
- [ ] No PII leaves the browser; no network calls except static asset loading.

---

## 24. Future Roadmap (V2+)

- Optional accounts + cloud sync (opt-in) while keeping guest mode.
- Spaced repetition (SM-2 lite) and daily review queue.
- Speech recognition practice with pronunciation scoring.
- Stroke-order animations and handwriting practice.
- PWA with offline caching and install prompt.
- Audio recordings by native speakers (with Web Speech fallback).
- Additional curricula (tones bootcamp, business Chinese, travel Chinese).
- Shareable achievement cards and social challenges.
- Traditional Chinese toggle.
- Localized tone-color coding for Pinyin.
- Teacher/classroom mode with exported progress reports.

---

## 25. Appendix A: Full Vocabulary Bank

> Approximate Myanmar pronunciation is shown in Myanmar script. Meanings are practical, not literal. `dNN-vNN` ids are stable references used by flashcards and quizzes.

### Day 1 — Greetings & Essentials

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် (ခန့်မှန်း) | English |
|---|---|---|---|---|---|
| d01-v01 | 你好 | nǐ hǎo | မင်္ဂလာပါ | နီဟောင် | hello |
| d01-v02 | 您好 | nín hǎo | မင်္ဂလာပါ (ယဉ်ကျေးစွာ) | နင်းဟောင် | hello (polite) |
| d01-v03 | 谢谢 | xièxie | ကျေးဇူးတင်ပါတယ် | ရှဲ့ရှဲ့ | thank you |
| d01-v04 | 再见 | zàijiàn | နှုတ်ဆက်ပါတယ် / ပြန်တော့မယ် | ဇိုင်းကျဲန် | goodbye |
| d01-v05 | 对不起 | duìbuqǐ | တောင်းပန်ပါတယ် | ဒွေးဘူချီ | sorry |
| d01-v06 | 没关系 | méi guānxi | ကိစ္စမရှိပါဘူး | မေ့ကွမ်းရှီ | it's okay |
| d01-v07 | 早上好 | zǎoshang hǎo | မနက်ခင်း မင်္ဂလာပါ | ဇောင်ရှောင် ဟောင် | good morning |
| d01-v08 | 晚安 | wǎn'ān | ကောင်းသောညပါ | ဝမ်းအန် | good night |
| d01-v09 | 请问 | qǐngwèn | တစ်ခုမေးပါရစေ | ချင်းဝိန်း | excuse me (may I ask) |
| d01-v10 | 不客气 | bú kèqi | ရပါတယ် / နေပါ | ဘူခေါ့ချီ | you're welcome |

### Day 2 — Numbers & Money

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d02-v01 | 一 | yī | တစ် | ယီ | one |
| d02-v02 | 二 | èr | နှစ် | အာ | two |
| d02-v03 | 三 | sān | သုံး | ဆန် | three |
| d02-v04 | 四 | sì | လေး | စီ | four |
| d02-v05 | 五 | wǔ | ငါး | ဝူ | five |
| d02-v06 | 六 | liù | ခြောက် | လျို | six |
| d02-v07 | 七 | qī | ခုနစ် | ချီ | seven |
| d02-v08 | 八 | bā | ရှစ် | ပါ | eight |
| d02-v09 | 九 | jiǔ | ကိုး | ကျို | nine |
| d02-v10 | 十 | shí | ဆယ် | ရှီ | ten |
| d02-v11 | 一百 | yì bǎi | ရာ | ယီပါယ် | one hundred |
| d02-v12 | 钱 | qián | ငွေ | ချန် | money |
| d02-v13 | 块 | kuài | ကျပ်/ယွမ် (ငွေယူနစ်) | ခွိုင် | yuan (currency unit) |
| d02-v14 | 多少钱 | duōshao qián | ဘယ်လောက်လဲ | ဒွါရှောင် ချန် | how much money |

### Day 3 — Introducing Yourself

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d03-v01 | 我 | wǒ | ကျွန်တော် / ကျွန်မ | ဝေါ | I / me |
| d03-v02 | 你 | nǐ | မင်း / နင် | နီ | you |
| d03-v03 | 他 | tā | သူ (ထီး) | ထာ | he / him |
| d03-v04 | 她 | tā | သူ (မ) | ထာ | she / her |
| d03-v05 | 叫 | jiào | ခေါ်သည် | ကျောင် | to be called |
| d03-v06 | 名字 | míngzi | နာမည် | မင်းဇီ | name |
| d03-v07 | 是 | shì | ဖြစ်သည် / ဟုတ်သည် | ရှီ | to be |
| d03-v08 | 中国人 | Zhōngguó rén | တရုတ်လူမျိုး | ဂျုံကွော ရိန်း | Chinese person |
| d03-v09 | 缅甸人 | Miǎndiàn rén | မြန်မာလူမျိုး | မျန်ဒျန် ရိန်း | Myanmar person |
| d03-v10 | 学生 | xuésheng | ကျောင်းသား | ရှဲ့ရှောင် | student |
| d03-v11 | 老师 | lǎoshī | ဆရာ / ဆရာမ | လောင်ရှီ | teacher |
| d03-v12 | 很高兴认识你 | hěn gāoxìng rènshi nǐ | တွေ့ရတာ ဝမ်းသာပါတယ် | ဟိန်းကောင်ရှင်း ရိန်းရှီ နီ | nice to meet you |

### Day 4 — Family & People

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d04-v01 | 家 | jiā | အိမ် / မိသားစု | ကျာ | home / family |
| d04-v02 | 爸爸 | bàba | အဖေ | ပါပါ | father |
| d04-v03 | 妈妈 | māma | အမေ | မာမာ | mother |
| d04-v04 | 哥哥 | gēge | အကို | ကာကာ | older brother |
| d04-v05 | 姐姐 | jiějie | အစ်မ | ကျဲ့ကျဲ့ | older sister |
| d04-v06 | 弟弟 | dìdi | ညီ | ဒီဒီ | younger brother |
| d04-v07 | 妹妹 | mèimei | နှမ | မေ့မေ့ | younger sister |
| d04-v08 | 儿子 | érzi | သား | အာဇီ | son |
| d04-v09 | 女儿 | nǚ'ér | သမီး | နျူအာ | daughter |
| d04-v10 | 爷爷 | yéye | အဘိုး (ဖခင်ဘက်) | ယဲ့ယဲ့ | paternal grandfather |
| d04-v11 | 奶奶 | nǎinai | အဘွား (ဖခင်ဘက်) | နိုင်းနိုင်း | paternal grandmother |
| d04-v12 | 朋友 | péngyou | သူငယ်ချင်း | ပိန်းယို | friend |

### Day 5 — Food & Drink

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d05-v01 | 吃 | chī | စားသည် | ချီ | to eat |
| d05-v02 | 喝 | hē | သောက်သည် | ဟာ | to drink |
| d05-v03 | 米饭 | mǐfàn | ထမင်း | မီဖန် | cooked rice |
| d05-v04 | 面条 | miàntiáo | ခေါက်ဆွဲ | မျန်ထျောင် | noodles |
| d05-v05 | 水 | shuǐ | ရေ | ရွှေ | water |
| d05-v06 | 茶 | chá | လက်ဖက်ရည် | ချာ | tea |
| d05-v07 | 咖啡 | kāfēi | ကော်ဖီ | ခါဖေ့ | coffee |
| d05-v08 | 好吃 | hǎochī | အရသာရှိသည် | ဟောင်ချီ | tasty |
| d05-v09 | 菜单 | càidān | ဟင်းပွဲစာရင်း | ချိုင်တန် | menu |
| d05-v10 | 服务员 | fúwùyuán | ဝန်ဆောင်သူ | ဖူဝူယွမ်း | waiter / server |
| d05-v11 | 我要 | wǒ yào | ကျွန်တော် … လိုချင်သည် | ဝေါ ယောင် | I want |
| d05-v12 | 买单 | mǎidān | ငွေရှင်းမယ် | မိုင်တန် | the bill, please |

### Day 6 — Shopping & Bargaining

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d06-v01 | 买 | mǎi | ဝယ်သည် | မိုင် | to buy |
| d06-v02 | 卖 | mài | ရောင်းသည် | မိုင် | to sell |
| d06-v03 | 商店 | shāngdiàn | ဆိုင် | ရှန်ဒျန် | shop |
| d06-v04 | 市场 | shìchǎng | ဈေး | ရှီချောင် | market |
| d06-v05 | 便宜 | piányi | ဈေးချိုသည် | ဖျန်းယီ | cheap |
| d06-v06 | 贵 | guì | ဈေးကြီးသည် | ကွေ | expensive |
| d06-v07 | 太贵了 | tài guì le | အရမ်းဈေးကြီးတယ် | ထိုင်းကွေလာ | too expensive |
| d06-v08 | 可以便宜一点吗 | kěyǐ piányi yìdiǎn ma | နည်းနည်းလျှော့လို့ရလား | ခားယီ ဖျန်းယီ ယီဒျန် မာ | can you make it cheaper? |
| d06-v09 | 这个 | zhège | ဒီဟာ | ဂျာကာ | this (one) |
| d06-v10 | 那个 | nàge | ဟိုဟာ | နာကာ | that (one) |
| d06-v11 | 衣服 | yīfu | အဝတ်အစား | ယီဖူ | clothes |
| d06-v12 | 鞋子 | xiézi | ဖိနပ် | ရှဲ့ဇီ | shoes |

### Day 7 — Directions & Transport

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d07-v01 | 去 | qù | သွားသည် | ချူ | to go |
| d07-v02 | 哪里 | nǎlǐ | ဘယ်မှာ | နာလီ | where |
| d07-v03 | 车站 | chēzhàn | ကားဂိတ် | ချာဂျန် | bus/transport station |
| d07-v04 | 火车站 | huǒchēzhàn | ရထားဘူတာ | ဟွောချာဂျန် | train station |
| d07-v05 | 机场 | jīchǎng | လေဆိပ် | ကျီချောင် | airport |
| d07-v06 | 左边 | zuǒbian | ဘယ်ဘက် | ဇွောပျန် | left side |
| d07-v07 | 右边 | yòubian | ညာဘက် | ယိုပျန် | right side |
| d07-v08 | 前面 | qiánmiàn | ရှေ့ | ချန်မျန် | front / ahead |
| d07-v09 | 后面 | hòumiàn | နောက် | ဟိုမျန် | behind |
| d07-v10 | 直走 | zhí zǒu | တည့်တည့်သွား | ဂျီဇို | go straight |
| d07-v11 | 出租车 | chūzūchē | တက္ကစီ | ချူဇူချာ | taxi |
| d07-v12 | 公共汽车 | gōnggòng qìchē | ဘတ်စ်ကား | ကုံကုံ ချီချာ | bus |

### Day 8 — Time, Days & Dates

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d08-v01 | 今天 | jīntiān | ဒီနေ့ | ကျင်းထျန် | today |
| d08-v02 | 明天 | míngtiān | မနက်ဖန် | မင်းထျန် | tomorrow |
| d08-v03 | 昨天 | zuótiān | မနေ့ | ဇွောထျန် | yesterday |
| d08-v04 | 现在 | xiànzài | အခု | ရှန်းဇိုင် | now |
| d08-v05 | 几点 | jǐ diǎn | ဘယ်နှစ်နာရီ | ကျီဒျန် | what time |
| d08-v06 | 早上 | zǎoshang | မနက် | ဇောင်ရှောင် | morning |
| d08-v07 | 中午 | zhōngwǔ | နေ့လယ် | ဂျုံဝူ | noon |
| d08-v08 | 晚上 | wǎnshang | ည | ဝမ်းရှောင် | evening / night |
| d08-v09 | 星期 | xīngqī | ရက်သတ္တပတ် | ရှင်းချီ | week |
| d08-v10 | 月 | yuè | လ (၁၂ လ) | ယွဲ | month |
| d08-v11 | 日 | rì | ရက် | ရီ | day (date) |
| d08-v12 | 年 | nián | နှစ် | နျန် | year |

### Day 9 — Daily Routine

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d09-v01 | 起床 | qǐchuáng | အိပ်ရာထသည် | ချီချွမ် | to get up |
| d09-v02 | 睡觉 | shuìjiào | အိပ်သည် | ရွှေကျောင် | to sleep |
| d09-v03 | 上班 | shàngbān | အလုပ်သွားသည် | ရှန်ပန် | to go to work |
| d09-v04 | 下班 | xiàbān | အလုပ်ဆင်းသည် | ရှာပန် | to finish work |
| d09-v05 | 吃饭 | chīfàn | ထမင်းစားသည် | ချီဖန် | to eat a meal |
| d09-v06 | 洗澡 | xǐzǎo | ရေချိုးသည် | ရှီဇောင် | to shower |
| d09-v07 | 工作 | gōngzuò | အလုပ် | ကုံဇွော | work / job |
| d09-v08 | 学习 | xuéxí | သင်ယူသည် | ရှဲ့ရှီ | to study |
| d09-v09 | 看电视 | kàn diànshì | တီဗီကြည့်သည် | ခန်ဒျန်ရှီ | to watch TV |
| d09-v10 | 手机 | shǒujī | မိုဘိုင်းဖုန်း | ရှိုကျီ | mobile phone |
| d09-v11 | 每天 | měitiān | နေ့တိုင်း | မေ့ထျန် | every day |
| d09-v12 | 然后 | ránhòu | ပြီးရင် | ရန်ဟို | then / afterwards |

### Day 10 — Weather & Seasons

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d10-v01 | 天气 | tiānqì | ရာသီဥတု | ထျန်ချီ | weather |
| d10-v02 | 热 | rè | ပူသည် | ရာ | hot |
| d10-v03 | 冷 | lěng | အေးသည် / ချမ်းသည် | လိန်း | cold |
| d10-v04 | 下雨 | xià yǔ | မိုးရွာသည် | ရှာ ယူ | to rain |
| d10-v05 | 晴天 | qíngtiān | နေသာသောနေ့ | ချင်းထျန် | sunny day |
| d10-v06 | 风 | fēng | လေ | ဖိန်း | wind |
| d10-v07 | 太阳 | tàiyáng | နေမင်း | ထိုင်းယန် | sun |
| d10-v08 | 多云 | duōyún | တိမ်ထူသည် | ဒွါယွန်း | cloudy |
| d10-v09 | 季节 | jìjié | ရာသီ | ကျီကျဲ့ | season |
| d10-v10 | 春天 | chūntiān | နွေဦး | ချွန်ထျန် | spring |
| d10-v11 | 夏天 | xiàtiān | နွေရာသီ | ရှာထျန် | summer |
| d10-v12 | 秋天 | qiūtiān | ဆောင်းဦး | ချျိုထျန် | autumn |
| d10-v13 | 冬天 | dōngtiān | ဆောင်းရာသီ | ဒုံထျန် | winter |

### Day 11 — Health & Emergencies

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d11-v01 | 医院 | yīyuàn | ဆေးရုံ | ယီယွမ်း | hospital |
| d11-v02 | 医生 | yīshēng | ဆရာဝန် | ယီရှိန်း | doctor |
| d11-v03 | 生病 | shēngbìng | နေမကောင်းဖြစ်သည် | ရှိန်ပင်း | to be sick |
| d11-v04 | 头疼 | tóuténg | ခေါင်းကိုက်သည် | ထိုထိန်း | headache |
| d11-v05 | 发烧 | fāshāo | အဖျားတက်သည် | ဖာရှောင် | fever |
| d11-v06 | 感冒 | gǎnmào | အအေးမိသည် | ကန်မောင် | to catch a cold |
| d11-v07 | 药 | yào | ဆေး | ယောင် | medicine |
| d11-v08 | 帮助 | bāngzhù | အကူအညီ | ပန်ဂျူ | help |
| d11-v09 | 救命 | jiùmìng | အကယ်ဒို! (ကယ်ပါ) | ကျိုမင်း | help! (emergency) |
| d11-v10 | 危险 | wēixiǎn | အန္တရာယ် | ဝေ့ရှန် | danger |
| d11-v11 | 警察 | jǐngchá | ရဲ | ကျင်းချာ | police |
| d11-v12 | 打电话 | dǎ diànhuà | ဖုန်းဆက်သည် | ဒါ ဒျန်ဟွာ | to make a phone call |

### Day 12 — Travel & Hotel

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d12-v01 | 酒店 | jiǔdiàn | ဟိုတယ် | ကျိုဒျန် | hotel |
| d12-v02 | 房间 | fángjiān | အခန်း | ဖန်ကျန် | room |
| d12-v03 | 预订 | yùdìng | ကြိုတင်မှာယူသည် | ယူဒင်း | to reserve / book |
| d12-v04 | 护照 | hùzhào | ပတ်စပို့ | ဟူဂျောင် | passport |
| d12-v05 | 飞机 | fēijī | လေယာဉ် | ဖေ့ကျီ | airplane |
| d12-v06 | 机票 | jīpiào | လေယာဉ်လက်မှတ် | ကျီဖျောင် | plane ticket |
| d12-v07 | 行李 | xíngli | အိတ်ဆွဲ / ပစ္စည်း | ရှင်းလီ | luggage |
| d12-v08 | 换钱 | huàn qián | ငွေလဲသည် | ဟွန်းချန် | to exchange money |
| d12-v09 | 旅游 | lǚyóu | ခရီးသွားသည် | လျူယို | to travel |
| d12-v10 | 地图 | dìtú | မြေပုံ | ဒီထူ | map |
| d12-v11 | 厕所 | cèsuǒ | အိမ်သာ | ချားသွော | toilet |
| d12-v12 | 在哪儿 | zài nǎr | ဘယ်မှာလဲ | ဇိုင်း နာရ် | where is it |

### Day 13 — Work, Study & Hobbies

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d13-v01 | 工作 | gōngzuò | အလုပ် | ကုံဇွော | work / job |
| d13-v02 | 公司 | gōngsī | ကုမ္ပဏီ | ကုံစီ | company |
| d13-v03 | 学校 | xuéxiào | ကျောင်း | ရှဲ့ရှောင် | school |
| d13-v04 | 爱好 | àihào | ဝါသနာ | အိုင်ဟောင် | hobby |
| d13-v05 | 喜欢 | xǐhuan | ကြိုက်သည် / နှစ်သက်သည် | ရှီဟွန် | to like |
| d13-v06 | 音乐 | yīnyuè | ဂီတ | ယင်းယွဲ | music |
| d13-v07 | 电影 | diànyǐng | ရုပ်ရှင် | ဒျန်ယင်း | movie |
| d13-v08 | 运动 | yùndòng | အားကစား | ယွန်ဒုံ | sports / exercise |
| d13-v09 | 读书 | dúshū | စာဖတ်သည် | ဒူရှူ | to read |
| d13-v10 | 篮球 | lánqiú | ဘတ်စကတ်ဘော | လန်ချို | basketball |
| d13-v11 | 唱歌 | chànggē | သီချင်းဆိုသည် | ချန်ကာ | to sing |
| d13-v12 | 跳舞 | tiàowǔ | ကခုန်သည် | ထျောဝူ | to dance |

### Day 14 — Review & Real-Life Conversation

| ID | 汉字 | Pinyin | မြန်မာအဓိပ္ပာယ် | အသံထွက် | English |
|---|---|---|---|---|---|
| d14-v01 | 恭喜 | gōngxǐ | ဂုဏ်ယူပါတယ် | ကုံရှီ | congratulations |
| d14-v02 | 完成 | wánchéng | ပြီးစီးသည် | ဝမ်ချိန်း | to complete |
| d14-v03 | 毕业 | bìyè | သင်တန်းဆင်းသည် | ပီယဲ့ | to graduate |
| d14-v04 | 希望 | xīwàng | မျှော်လင့်သည် | ရှီဝမ်း | to hope |
| d14-v05 | 未来 | wèilái | အနာဂတ် | ဝေ့လိုင် | future |
| d14-v06 | 加油 | jiāyóu | ကြိုးစားပါ / အားတင်းပါ | ကျာယို | keep it up |
| d14-v07 | 一定 | yídìng | သေချာပေါက် | ယီဒင်း | definitely |
| d14-v08 | 我会说中文 | wǒ huì shuō Zhōngwén | ကျွန်တော် တရုတ်လို ပြောတတ်သည် | ဝေါ ဟွေ ရွှော ဂျုံဝိန်း | I can speak Chinese |
| d14-v09 | 谢谢你的帮助 | xièxie nǐ de bāngzhù | သင့်အကူအညီအတွက် ကျေးဇူးတင်ပါတယ် | ရှဲ့ရှဲ့ နီတာ ပန်ဂျူ | thank you for your help |
| d14-v10 | 再见 | zàijiàn | နှုတ်ဆက်ပါတယ် | ဇိုင်းကျဲန် | goodbye |

---

## 26. Appendix B: Quiz Bank

> V1 requires **exactly 5 questions per day**. Below are representative examples for Days 1–3; Days 4–14 follow the same formats and are authored alongside each lesson.

### Day 1 sample quiz

**Q1 (multiple-choice).** 你好 means…
- A. Goodbye
- B. Hello ✅
- C. Thank you
- D. Sorry

**Q2 (multiple-choice).** How do you say "thank you"?
- A. 对不起
- B. 再见
- C. 谢谢 ✅
- D. 你好

**Q3 (listen-select).** *Audio:* 再见
- A. Hello
- B. Thank you
- C. Goodbye ✅
- D. Good night

**Q4 (match-meaning).** 没关系 is closest to…
- A. It's okay ✅
- B. Excuse me
- C. Good morning
- D. You're welcome

**Q5 (multiple-choice).** Which is the polite form of "hello"?
- A. 你好
- B. 您好 ✅
- C. 晚安
- D. 早上好

### Day 2 sample quiz

**Q1.** What number is 七?
- A. 6
- B. 7 ✅
- C. 8
- D. 9

**Q2.** 三 + 四 = ?
- A. 五
- B. 六
- C. 七 ✅
- D. 八

**Q3 (listen-select).** *Audio:* 多少钱
- A. How are you?
- B. What time is it?
- C. How much money? ✅
- D. Where are you?

**Q4.** 一百 is…
- A. Ten
- B. One hundred ✅
- C. One thousand
- D. One

**Q5 (multiple-choice).** Which word means "money"?
- A. 块
- B. 钱 ✅
- C. 十
- D. 百

### Day 3 sample quiz

**Q1.** "我叫 Mei" means…
- A. I am Mei
- B. My name is Mei ✅
- C. She is Mei
- D. I like Mei

**Q2.** Which pronoun is used for a female "she"?
- A. 他
- B. 我
- C. 她 ✅
- D. 你

**Q3.** 我是学生 means…
- A. I am a teacher
- B. I am a student ✅
- C. You are a student
- D. I am Chinese

**Q4 (listen-select).** *Audio:* 很高兴认识你
- A. Goodbye
- B. Nice to meet you ✅
- C. Thank you
- D. Good morning

**Q5.** 缅甸人 refers to…
- A. A Chinese person
- B. A Myanmar person ✅
- C. A teacher
- D. A student

### Question type templates

| Type | Prompt | Options | Correct |
|---|---|---|---|
| multiple-choice | Target word/sentence | 4 plausible distractors | 1 |
| listen-select | Hidden Hanzi, audio plays | 4 meanings | 1 |
| match-meaning | Hanzi/Pinyin | 4 Myanmar/English meanings | 1 |

**Authoring rules:** distractors must be same-category (e.g., all greetings) and never ambiguous. Provide an explanation for each answer. Shuffle choice order at runtime while tracking `correctChoiceId`.

---

## 27. Appendix C: Myanmar UI Glossary

Use these standard translations for UI chrome (keep key parity with `en.ts`).

| Key | English | မြန်မာ |
|---|---|---|
| `appName` | 14-Day Mandarin Mastery | ၁၄ ရက် မန်ဒရင်း ကျွမ်းကျင်မှု |
| `nav.home` | Home | ပင်မစာမျက်နှာ |
| `nav.lessons` | Lessons | သင်ခန်းစာများ |
| `nav.certificate` | Certificate | လက်မှတ် |
| `nav.settings` | Settings | ဆက်တင် |
| `home.heroTitle` | Learn Mandarin in 14 days | ၁၄ ရက်အတွင်း မန်ဒရင်း သင်ယူပါ |
| `home.heroSubtitle` | Practical Chinese for everyday life. | နေ့စဉ်ဘဝအတွက် အသုံးဝင်သော တရုတ်စကား |
| `home.continue` | Continue Day {day} | နေ့ {day} ကို ဆက်လုပ်ပါ |
| `home.overallProgress` | {done} of 14 days complete | ၁၄ ရက်အနက် {done} ရက် ပြီးစီး |
| `home.streak` | Day streak | ဆက်တိုက် လုပ်ဆောင်သည့် ရက် |
| `home.locked` | Locked | ပိတ်ထားသည် |
| `home.complete` | Completed | ပြီးစီးသည် |
| `home.startDay1` | Start Day 1 | နေ့ ၁ ကို စတင်ပါ |
| `lesson.objective` | Today's goal | ယနေ့ ရည်မှန်းချက် |
| `lesson.vocabulary` | Vocabulary | ဝေါဟာရများ |
| `lesson.flashcards` | Flashcards | ဖလက်ရှ်ကတ်များ |
| `lesson.dialogue` | Dialogue | စကားပြောခန်း |
| `lesson.grammar` | Grammar | သဒ္ဒါ |
| `lesson.quiz` | Daily quiz | နေ့စဉ် ပဟေဋ္ဌိ |
| `lesson.markComplete` | Mark day complete | ဒီနေ့ကို ပြီးစီးအဖြစ် မှတ်ပါ |
| `lesson.nextDay` | Next day | နောက်နေ့ |
| `lesson.prevDay` | Previous day | ယခင်နေ့ |
| `lesson.flip` | Flip card | ကတ်လှန်ပါ |
| `lesson.knowIt` | Know it | သိပါပြီ |
| `lesson.review` | Review | ပြန်လေ့လာ |
| `lesson.playAll` | Play all | အားလုံး ဖွင့်ပါ |
| `lesson.play` | Play audio | အသံဖွင့်ပါ |
| `lesson.stop` | Stop | ရပ်ပါ |
| `quiz.correct` | Correct! | မှန်ပါတယ်! |
| `quiz.wrong` | Not quite | မမှန်သေးပါ |
| `quiz.retry` | Try again | ထပ်ကြိုးစားပါ |
| `quiz.score` | You scored {score}/5 | ရမှတ် {score}/၅ |
| `quiz.next` | Next | ရှေ့သို့ |
| `quiz.finish` | Finish | ပြီးဆုံး |
| `certificate.title` | Certificate of Completion | သင်တန်းပြီးဆုံးကြောင်း လက်မှတ် |
| `certificate.namePlaceholder` | Your name | သင့်နာမည် |
| `certificate.download` | Download certificate | လက်မှတ် ဒေါင်းလုဒ်ဆွဲပါ |
| `certificate.locked` | Complete all 14 days to unlock | လက်မှတ်ရရန် ၁၄ ရက်အားလုံး ပြီးပါစေ |
| `certificate.issued` | Issued on {date} | {date} တွင် ထုတ်ပေးသည် |
| `settings.theme` | Theme | အပြင်အဆင် |
| `settings.language` | Language | ဘာသာစကား |
| `settings.light` | Light | အလင်း |
| `settings.dark` | Dark | အမှောင် |
| `settings.system` | System | စနစ်အတိုင်း |
| `settings.reset` | Reset progress | တိုးတက်မှု ပြန်လည်သတ်မှတ် |
| `settings.about` | About | အကြောင်း |
| `common.cancel` | Cancel | ပယ်ဖျက် |
| `common.confirm` | Confirm | အတည်ပြု |
| `common.close` | Close | ပိတ် |
| `common.loading` | Loading… | ဖွင့်နေသည်… |
| `common.offlineSaved` | Progress saved on this device | တိုးတက်မှုကို ဤစက်တွင် သိမ်းထားသည် |

---

## Appendix D: Environment & Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test"
  }
}
```

**Required dependencies (indicative):**

```text
dependencies:    react, react-dom, react-router-dom, lucide-react
devDependencies: vite, @vitejs/plugin-react, typescript, tailwindcss,
                 postcss, autoprefixer, eslint, prettier,
                 vitest, @testing-library/react, @testing-library/jest-dom,
                 jsdom, @playwright/test
```

**Browser support:** last 2 versions of Chrome, Edge, Firefox, Safari; Chrome Android; Safari iOS 15+. Web Speech API quality varies by OS — see §15 fallback rules.

---

*End of specification.*
