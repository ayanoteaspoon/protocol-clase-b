import { dailyPrefix } from './daily-review'
import { useCallback, useEffect, useState } from 'react'
import type {
  ExamHistoryEntry,
  FinalExamSummary,
  QuestionProgress,
  TopicSlug,
  UserProgress,
} from '@/types/exam'

const STORAGE_KEY = 'protocol-clase-b:progress:v1'

const VALID_TOPICS = new Set<TopicSlug>([
  'siniestros-transito',
  'principios-conduccion',
  'convivencia-vial',
  'persona-transito',
  'usuarios-vulnerables',
  'normas-circulacion',
  'circunstancias-especiales',
  'conduccion-eficiente',
  'informaciones-importantes',
])

const VALID_EXAM_MODES = new Set(['official', 'practice'])
const VALID_EXAM_KINDS = new Set(['simulator', 'practice', 'chapter-check', 'final-exam'])

const EMPTY_PROGRESS: UserProgress = {
  questions: {},
  bookmarks: {},
  history: [],
  streak: 0,
  bestStreak: 0,
  readPages: {},
  readLessons: {},
  passedChapters: {},
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isNonNegInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function isFiniteNonNeg(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function sanitizeQuestions(raw: unknown): Record<string, QuestionProgress> {
  if (!isRecord(raw)) return {}
  const result: Record<string, QuestionProgress> = {}
  for (const [id, entry] of Object.entries(raw)) {
    if (!id || !isRecord(entry)) continue
    if (
      !isNonNegInt(entry.attempts) ||
      !isNonNegInt(entry.correct) ||
      typeof entry.lastCorrect !== 'boolean' ||
      !isFiniteNonNeg(entry.lastAnsweredAt)
    ) {
      continue
    }
    result[id] = {
      attempts: entry.attempts,
      correct: Math.min(entry.correct, entry.attempts),
      lastCorrect: entry.lastCorrect,
      lastAnsweredAt: entry.lastAnsweredAt,
    }
  }
  return result
}

function sanitizeStringBoolMap(raw: unknown): Record<string, boolean> {
  if (!isRecord(raw)) return {}
  const result: Record<string, boolean> = {}
  for (const [key, value] of Object.entries(raw)) {
    if (key && typeof value === 'boolean') result[key] = value
  }
  return result
}

function sanitizeNumberBoolMap(raw: unknown): Record<number, boolean> {
  if (!isRecord(raw)) return {}
  const result: Record<number, boolean> = {}
  for (const [key, value] of Object.entries(raw)) {
    const num = Number(key)
    if (Number.isInteger(num) && num >= 0 && typeof value === 'boolean') {
      result[num] = value
    }
  }
  return result
}

function sanitizeHistory(raw: unknown): ExamHistoryEntry[] {
  if (!Array.isArray(raw)) return []
  const result: ExamHistoryEntry[] = []
  for (const item of raw) {
    if (!isRecord(item)) continue
    if (
      typeof item.id !== 'string' ||
      typeof item.mode !== 'string' ||
      !VALID_EXAM_MODES.has(item.mode) ||
      typeof item.title !== 'string' ||
      !isFiniteNonNeg(item.score) ||
      !isFiniteNonNeg(item.maxScore) ||
      typeof item.passed !== 'boolean' ||
      !isNonNegInt(item.questionCount) ||
      !isFiniteNonNeg(item.durationSec) ||
      !isFiniteNonNeg(item.finishedAt)
    ) {
      continue
    }
    const kind =
      typeof item.kind === 'string' && VALID_EXAM_KINDS.has(item.kind)
        ? (item.kind as ExamHistoryEntry['kind'])
        : undefined
    result.push({
      id: item.id,
      mode: item.mode as ExamHistoryEntry['mode'],
      ...(kind ? { kind } : {}),
      title: item.title,
      score: item.score,
      maxScore: item.maxScore,
      passed: item.passed,
      questionCount: item.questionCount,
      durationSec: item.durationSec,
      finishedAt: item.finishedAt,
    })
  }
  return result.slice(0, 30)
}

function sanitizeFinalExam(raw: unknown): FinalExamSummary | undefined {
  if (!isRecord(raw)) return undefined
  if (
    typeof raw.passed !== 'boolean' ||
    !isFiniteNonNeg(raw.bestScore) ||
    !isFiniteNonNeg(raw.maxScore) ||
    raw.maxScore <= 0 ||
    !isFiniteNonNeg(raw.lastScore) ||
    typeof raw.lastPassed !== 'boolean' ||
    !isFiniteNonNeg(raw.lastFinishedAt) ||
    !isNonNegInt(raw.attempts)
  ) {
    return undefined
  }
  const weakTopics = Array.isArray(raw.weakTopics)
    ? raw.weakTopics.filter((t): t is TopicSlug => typeof t === 'string' && VALID_TOPICS.has(t as TopicSlug))
    : []
  return {
    passed: raw.passed,
    bestScore: raw.bestScore,
    maxScore: raw.maxScore,
    lastScore: raw.lastScore,
    lastPassed: raw.lastPassed,
    lastFinishedAt: raw.lastFinishedAt,
    attempts: raw.attempts,
    weakTopics,
  }
}

export function parseProgress(raw: string | null): UserProgress {
  if (!raw) return EMPTY_PROGRESS
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return EMPTY_PROGRESS
    const streak = isNonNegInt(parsed.streak) ? parsed.streak : 0
    const bestStreak = isNonNegInt(parsed.bestStreak) ? Math.max(streak, parsed.bestStreak) : streak
    const finalExam = sanitizeFinalExam(parsed.finalExam)
    return {
      questions: sanitizeQuestions(parsed.questions),
      bookmarks: sanitizeStringBoolMap(parsed.bookmarks),
      history: sanitizeHistory(parsed.history),
      streak,
      bestStreak,
      readPages: sanitizeNumberBoolMap(parsed.readPages),
      readLessons: sanitizeStringBoolMap(parsed.readLessons),
      passedChapters: sanitizeNumberBoolMap(parsed.passedChapters),
      ...(finalExam ? { finalExam } : {}),
    }
  } catch {
    return EMPTY_PROGRESS
  }
}

function loadProgress(): UserProgress {
  try {
    return parseProgress(localStorage.getItem(STORAGE_KEY))
  } catch {
    return EMPTY_PROGRESS
  }
}

export function useExamProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore quota errors in private browsing.
    }
  }, [progress])

  const recordAnswer = useCallback((questionId: string, correct: boolean) => {
    setProgress((prev) => {
      const existing = prev.questions[questionId]
      const nextStreak = correct ? prev.streak + 1 : 0
      return {
        ...prev,
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        questions: {
          ...prev.questions,
          [questionId]: {
            attempts: (existing?.attempts ?? 0) + 1,
            correct: (existing?.correct ?? 0) + (correct ? 1 : 0),
            lastCorrect: correct,
            lastAnsweredAt: Date.now(),
          },
        },
      }
    })
  }, [])

  const recordExamCompletion = useCallback(
    (entry: ExamHistoryEntry, answers: Array<{ questionId: string; correct: boolean }>) => {
      setProgress((prev) => {
        const nextQuestions = { ...prev.questions }
        let streak = prev.streak
        let bestStreak = prev.bestStreak
        const now = Date.now()
        for (const item of answers) {
          const existing = nextQuestions[item.questionId]
          streak = item.correct ? streak + 1 : 0
          bestStreak = Math.max(bestStreak, streak)
          nextQuestions[item.questionId] = {
            attempts: (existing?.attempts ?? 0) + 1,
            correct: (existing?.correct ?? 0) + (item.correct ? 1 : 0),
            lastCorrect: item.correct,
            lastAnsweredAt: now,
          }
        }
        return {
          ...prev,
          streak,
          bestStreak,
          questions: nextQuestions,
          history: [entry, ...prev.history].slice(0, 30),
        }
      })
    },
    []
  )

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const next = { ...prev.bookmarks }
      if (next[questionId]) delete next[questionId]
      else next[questionId] = true
      return { ...prev, bookmarks: next }
    })
  }, [])

  const markPageRead = useCallback((page: number) => {
    setProgress((prev) => {
      if (prev.readPages[page]) return prev
      return {
        ...prev,
        readPages: { ...prev.readPages, [page]: true },
      }
    })
  }, [])

  const markLessonRead = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.readLessons[lessonId]) return prev
      return {
        ...prev,
        readLessons: { ...prev.readLessons, [lessonId]: true },
      }
    })
  }, [])

  const markChapterPassed = useCallback((chapter: number) => {
    setProgress((prev) => {
      if (prev.passedChapters[chapter]) return prev
      return {
        ...prev,
        passedChapters: { ...prev.passedChapters, [chapter]: true },
      }
    })
  }, [])

  const recordFinalExamAttempt = useCallback(
    (result: { score: number; maxScore: number; passed: boolean; finishedAt: number; weakTopics: TopicSlug[] }) => {
      setProgress((prev) => {
        const previous = prev.finalExam
        return {
          ...prev,
          finalExam: {
            passed: Boolean(previous?.passed || result.passed),
            bestScore: Math.max(previous?.bestScore ?? 0, result.score),
            maxScore: result.maxScore,
            lastScore: result.score,
            lastPassed: result.passed,
            lastFinishedAt: result.finishedAt,
            attempts: (previous?.attempts ?? 0) + 1,
            weakTopics: result.weakTopics,
          },
        }
      })
    },
    []
  )

  const resetProgress = useCallback(() => {
    try {
      for (const key of Object.keys(localStorage)) {
        if (key.startsWith(dailyPrefix)) localStorage.removeItem(key)
      }
    } catch {
      // The browser may block local storage.
    }
    setProgress(EMPTY_PROGRESS)
  }, [])

  return {
    progress,
    recordAnswer,
    recordExamCompletion,
    toggleBookmark,
    markPageRead,
    markLessonRead,
    markChapterPassed,
    recordFinalExamAttempt,
    resetProgress,
  }
}
