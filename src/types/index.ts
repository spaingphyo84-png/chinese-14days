export type Locale = "my" | "en";
export type ThemeMode = "light" | "dark" | "system";
export type DayStatus = "locked" | "available" | "in-progress" | "complete";

export interface Bilingual {
  my: string;
  en: string;
}

export interface VocabItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: Bilingual;
  pronunciationMy: string;
  partOfSpeech?: string;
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
  pattern: string;
  examples: Array<{ hanzi: string; pinyin: string; meaning: Bilingual }>;
}

export type QuizType = "multiple-choice" | "listen-select" | "match-meaning";

export interface QuizQuestion {
  id: string;
  type: QuizType;
  prompt: Bilingual;
  audioText?: string;
  choices: Array<{ id: string; label: string }>;
  correctChoiceId: string;
  explanation?: Bilingual;
}

export interface Lesson {
  day: number;
  slug: string;
  title: Bilingual;
  subtitle: Bilingual;
  icon: string;
  estimatedMinutes: number;
  objective: Bilingual;
  vocabulary: VocabItem[];
  grammar: GrammarNote[];
  dialogue: {
    title: Bilingual;
    setting: Bilingual;
    lines: DialogueLine[];
  };
  flashcards: string[];
  quiz: QuizQuestion[];
}

export interface DayProgress {
  day: number;
  status: DayStatus;
  bestQuizScore: number;
  quizAttempts: number;
  flashcardsSeen: number;
  completedAt?: string;
  lastVisitedAt?: string;
}

export interface ProgressState {
  version: 1;
  completedDays: number[];
  days: Record<number, DayProgress>;
  streak: {
    current: number;
    best: number;
    lastActiveDate?: string;
  };
  totalQuizCorrect: number;
  totalQuizAnswered: number;
  certificate: {
    unlocked: boolean;
    learnerName?: string;
    issuedAt?: string;
    certificateId?: string;
  };
  settings: {
    locale: Locale;
    theme: ThemeMode;
    freeExplore: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export type Dictionary = {
  appName: string;
  tagline: string;
  nav: { home: string; lessons: string; certificate: string; settings: string };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    continue: string;
    start: string;
    overallProgress: string;
    daysComplete: string;
    streak: string;
    bestStreak: string;
    locked: string;
    complete: string;
    inProgress: string;
    available: string;
    startDay1: string;
    review: string;
    quizBest: string;
    minutes: string;
    allDone: string;
    allDoneBody: string;
    viewCertificate: string;
  };
  lesson: {
    objective: string;
    vocabulary: string;
    flashcards: string;
    dialogue: string;
    grammar: string;
    quiz: string;
    markComplete: string;
    completed: string;
    nextDay: string;
    prevDay: string;
    flip: string;
    knowIt: string;
    reviewAgain: string;
    playAll: string;
    play: string;
    stop: string;
    cardOf: string;
    tapToFlip: string;
    deckDone: string;
    deckDoneBody: string;
    restartDeck: string;
    hideMyanmar: string;
    showMyanmar: string;
    day: string;
    of: string;
    backToHome: string;
    listening: string;
    sentence: string;
  };
  quiz: {
    correct: string;
    wrong: string;
    retry: string;
    score: string;
    next: string;
    finish: string;
    question: string;
    passed: string;
    notPassed: string;
    explanation: string;
    listenPrompt: string;
    chooseMeaning: string;
    chooseAnswer: string;
  };
  certificate: {
    title: string;
    subtitle: string;
    namePlaceholder: string;
    nameLabel: string;
    download: string;
    locked: string;
    lockedBody: string;
    issued: string;
    id: string;
    preview: string;
    nameRequired: string;
    unlockedTitle: string;
    unlockedBody: string;
    goLearn: string;
    certifies: string;
    program: string;
    myanmarTitle: string;
    myanmarLine: string;
    generatedBy: string;
    downloadError: string;
  };
  settings: {
    theme: string;
    language: string;
    light: string;
    dark: string;
    system: string;
    freeExplore: string;
    freeExploreBody: string;
    reset: string;
    resetBody: string;
    resetConfirm: string;
    resetPlaceholder: string;
    about: string;
    aboutBody: string;
    dataNote: string;
    version: string;
    cancel: string;
    confirm: string;
  };
  common: {
    cancel: string;
    confirm: string;
    close: string;
    loading: string;
    saved: string;
    home: string;
    of: string;
    correct: string;
    incorrect: string;
    xp: string;
    createdBy: string;
  };
  notFound: { title: string; body: string; back: string };
};

export type ProgressUpdater = (prev: ProgressState) => ProgressState;
