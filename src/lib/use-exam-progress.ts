import { useCallback, useEffect, useState } from 'react'
import type { ExamHistoryEntry, UserProgress } from '@/types/exam'

const STORAGE_KEY = 'protocol-clase-b:progress:v1'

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

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_PROGRESS
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    return {
      questions: parsed.questions ?? {},
      bookmarks: parsed.bookmarks ?? {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      readPages: parsed.readPages ?? {},
      readLessons: parsed.readLessons ?? {},
      passedChapters: parsed.passedChapters ?? {},
    }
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

  const resetProgress = useCallback(() => {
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
    resetProgress,
  }
}
