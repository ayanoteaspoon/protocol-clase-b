export type TopicSlug =
  | 'siniestros-transito'
  | 'principios-conduccion'
  | 'convivencia-vial'
  | 'persona-transito'
  | 'usuarios-vulnerables'
  | 'normas-circulacion'
  | 'circunstancias-especiales'
  | 'conduccion-eficiente'
  | 'informaciones-importantes'

export type NavSection = 'dashboard' | 'exam' | 'bank' | 'manual'

export type VisualKind = 'sign' | 'diagram' | 'scene'

export interface Question {
  id: string
  source: 'conaset-2024' | 'conaset-classic' | 'generated'
  topic: TopicSlug
  chapter: number
  prompt: string
  options: string[]
  correctIndices: number[]
  multiSelect: boolean
  doublePoints: boolean
  image: string | null
  imageAlt?: string | null
  visualKind?: VisualKind | null
  explanation: string | null
  optionExplanations?: string[] | null
  manualPage: number | null
  /** Related July 2024 reader passage when the cited edition differs. */
  readerPage?: number | null
  edition?: string
  section?: string
  manualExcerpt: string | null
}

export interface StudyLesson {
  id: string
  title: string
  pages: string
  readMinutes: number
  markdown: string
}

export interface StudyChapter {
  chapter: number
  topic: TopicSlug
  title: string
  pages: string
  summary: string
  lessons: StudyLesson[]
}

export interface ManualSection {
  page: number
  heading: string
  content: string
}

export interface ManualChapter {
  chapter: number
  topic: TopicSlug
  slug: string
  title: string
  pages: string
  wordCount: number
  sections: ManualSection[]
}

export type ExamMode = 'official' | 'practice'

export type PracticeFilter = 'all' | 'double-points' | 'signs' | 'images' | 'ai-generated' | 'missed' | 'bookmarked'

export type ExamKind = 'simulator' | 'practice' | 'chapter-check' | 'final-exam'

export interface ExamConfig {
  mode: ExamMode
  kind?: ExamKind
  topic: TopicSlug | 'all'
  filter: PracticeFilter
  count: number
  title: string
  /** If set, passing this exam unlocks the next chapter in Aprender la Teoría. */
  chapterCheck?: number
}

export interface AnswerRecord {
  selected: number[]
  submitted: boolean
  correct: boolean
}

export interface ActiveExamSession {
  phase: 'active'
  id: string
  config: ExamConfig
  questions: Question[]
  currentIndex: number
  answers: Record<string, AnswerRecord>
  flagged: Record<string, boolean>
  startedAt: number
  /** Duration in seconds (2700s = 45 min for official CONASET exam, null for untimed practice). */
  timeLimitSec: number | null
}

export interface ReviewExamSession {
  phase: 'review'
  id: string
  config: ExamConfig
  questions: Question[]
  answers: Record<string, AnswerRecord>
  flagged: Record<string, boolean>
  startedAt: number
  finishedAt: number
  score: number
  maxScore: number
  passThreshold: number
  passed: boolean
}

export type ExamState =
  | { phase: 'idle' }
  | ActiveExamSession
  | ReviewExamSession

export interface QuestionProgress {
  attempts: number
  correct: number
  lastCorrect: boolean
  lastAnsweredAt: number
}

export interface ExamHistoryEntry {
  id: string
  mode: ExamMode
  kind?: ExamKind
  title: string
  score: number
  maxScore: number
  passed: boolean
  questionCount: number
  durationSec: number
  finishedAt: number
}

export interface FinalExamSummary {
  passed: boolean
  bestScore: number
  maxScore: number
  lastScore: number
  lastPassed: boolean
  lastFinishedAt: number
  attempts: number
  weakTopics: TopicSlug[]
}

export interface UserProgress {
  questions: Record<string, QuestionProgress>
  bookmarks: Record<string, boolean>
  history: ExamHistoryEntry[]
  streak: number
  bestStreak: number
  readPages: Record<number, boolean>
  readLessons: Record<string, boolean>
  passedChapters: Record<number, boolean>
  finalExam?: FinalExamSummary
}
