import type {
  ActiveExamSession,
  AnswerRecord,
  ExamConfig,
  ExamState,
  PracticeFilter,
  Question,
  ReviewExamSession,
  TopicSlug,
  UserProgress,
} from '@/types/exam'

/** Official Chilean CONASET Class B exam parameters. */
export const OFFICIAL_EXAM_QUESTIONS = 35
export const OFFICIAL_DOUBLE_POINT_COUNT = 3
export const OFFICIAL_MAX_SCORE = 38
export const OFFICIAL_PASS_SCORE = 33
export const OFFICIAL_TIME_LIMIT_SEC = 45 * 60

export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const tmp = arr[i]!
    arr[i] = arr[j]!
    arr[j] = tmp
  }
  return arr
}

export function isSelectionCorrect(question: Question, selected: readonly number[]): boolean {
  if (selected.length !== question.correctIndices.length) return false
  const uniqueSelected = new Set<number>()
  for (const idx of selected) {
    if (!Number.isInteger(idx) || idx < 0 || idx >= question.options.length) return false
    if (uniqueSelected.has(idx)) return false
    uniqueSelected.add(idx)
  }
  return question.correctIndices.every((idx) => uniqueSelected.has(idx))
}

export function questionPoints(question: Question): number {
  return question.doublePoints ? 2 : 1
}

/**
 * Builds an official Chilean CONASET Class B mock exam:
 * 32 single-point + 3 double-point questions = 35 questions, 38 points max, pass >= 33.
 */
export function buildOfficialExamQuestions(
  pool: readonly Question[],
  rng: () => number = Math.random
): Question[] {
  const base = pool
  if (base.filter((q) => q.doublePoints).length < OFFICIAL_DOUBLE_POINT_COUNT ||
      base.filter((q) => !q.doublePoints).length < OFFICIAL_EXAM_QUESTIONS - OFFICIAL_DOUBLE_POINT_COUNT) return []

  const doublePool = shuffle(
    base.filter((q) => q.doublePoints),
    rng
  )
  const singlePool = shuffle(
    base.filter((q) => !q.doublePoints),
    rng
  )

  const pickedDouble = doublePool.slice(0, OFFICIAL_DOUBLE_POINT_COUNT)
  const pickedSingle = singlePool.slice(0, OFFICIAL_EXAM_QUESTIONS - pickedDouble.length)
  return shuffle([...pickedDouble, ...pickedSingle], rng)
}

export function buildPracticeQuestions(
  pool: readonly Question[],
  config: ExamConfig,
  progress: UserProgress,
  rng: () => number = Math.random
): Question[] {
  if (config.mode === 'official') {
    return buildOfficialExamQuestions(pool, rng)
  }

  const filtered = filterPracticeQuestions(pool, config, progress)
  return shuffle(filtered, rng).slice(0, Math.max(1, config.count))
}

export function filterPracticeQuestions(
  pool: readonly Question[],
  config: { topic: TopicSlug | 'all'; filter: PracticeFilter },
  progress: UserProgress
): Question[] {
  let filtered = pool.filter((q) => (config.topic === 'all' ? true : q.topic === config.topic))

  switch (config.filter) {
    case 'double-points':
      filtered = filtered.filter((q) => q.doublePoints)
      break
    case 'signs':
      filtered = filtered.filter((q) => q.visualKind === 'sign')
      break
    case 'images':
      filtered = filtered.filter((q) => q.image !== null)
      break
    case 'ai-generated':
      filtered = filtered.filter((q) => q.source === 'generated')
      break
    case 'missed':
      filtered = filtered.filter((q) => {
        const stat = progress.questions[q.id]
        return stat !== undefined && (!stat.lastCorrect || stat.correct < stat.attempts)
      })
      break
    case 'bookmarked':
      filtered = filtered.filter((q) => Boolean(progress.bookmarks[q.id]))
      break
    case 'all':
      break
  }

  return filtered
}

export function scoreExam(
  questions: readonly Question[],
  answers: Record<string, AnswerRecord>,
  mode: ExamConfig['mode']
): { score: number; maxScore: number; passThreshold: number; passed: boolean } {
  let score = 0
  let maxScore = 0
  for (const q of questions) {
    const pts = questionPoints(q)
    maxScore += pts
    const ans = answers[q.id]
    if (ans && isSelectionCorrect(q, ans.selected)) {
      score += pts
    }
  }
  const passThreshold =
    mode === 'official' && maxScore === OFFICIAL_MAX_SCORE
      ? OFFICIAL_PASS_SCORE
      : Math.ceil(maxScore * (OFFICIAL_PASS_SCORE / OFFICIAL_MAX_SCORE))

  return {
    score,
    maxScore,
    passThreshold,
    passed: maxScore > 0 && score >= passThreshold,
  }
}

export interface TopicBreakdown {
  topic: TopicSlug
  correct: number
  total: number
  pointsEarned: number
  pointsMax: number
}

export function computeTopicBreakdown(
  questions: readonly Question[],
  answers: Record<string, AnswerRecord>
): TopicBreakdown[] {
  const map = new Map<TopicSlug, TopicBreakdown>()
  for (const q of questions) {
    const entry = map.get(q.topic) ?? {
      topic: q.topic,
      correct: 0,
      total: 0,
      pointsEarned: 0,
      pointsMax: 0,
    }
    const pts = questionPoints(q)
    const ok = Boolean(answers[q.id] && isSelectionCorrect(q, answers[q.id]!.selected))
    entry.total += 1
    entry.pointsMax += pts
    if (ok) {
      entry.correct += 1
      entry.pointsEarned += pts
    }
    map.set(q.topic, entry)
  }
  return Array.from(map.values()).sort((a, b) => a.correct / a.total - b.correct / b.total)
}

export type ExamAction =
  | { type: 'START'; config: ExamConfig; questions: Question[]; now?: number }
  | { type: 'SELECT_OPTION'; optionIndex: number }
  | { type: 'SUBMIT_CURRENT' }
  | { type: 'NEXT' }
  | { type: 'PREV' }
  | { type: 'JUMP'; index: number }
  | { type: 'TOGGLE_FLAG' }
  | { type: 'FINISH'; now?: number }
  | { type: 'RESET' }

export function examReducer(state: ExamState, action: ExamAction): ExamState {
  switch (action.type) {
    case 'START': {
      if (action.questions.length === 0) return state
      const now = action.now ?? Date.now()
      const next: ActiveExamSession = {
        phase: 'active',
        id: `exam-${now}`,
        config: action.config,
        questions: action.questions,
        currentIndex: 0,
        answers: {},
        flagged: {},
        startedAt: now,
        timeLimitSec: action.config.mode === 'official' ? OFFICIAL_TIME_LIMIT_SEC : null,
      }
      return next
    }

    case 'RESET':
      return { phase: 'idle' }

    case 'SELECT_OPTION': {
      if (state.phase !== 'active') return state
      const q = state.questions[state.currentIndex]
      if (!q) return state
      if (!Number.isInteger(action.optionIndex) || action.optionIndex < 0 || action.optionIndex >= q.options.length) {
        return state
      }
      const existing = state.answers[q.id]
      // In practice mode, once submitted the answer is locked for review.
      if (state.config.mode === 'practice' && existing?.submitted) return state

      const prevSelected = existing?.selected ?? []
      let nextSelected: number[]
      if (q.multiSelect) {
        nextSelected = prevSelected.includes(action.optionIndex)
          ? prevSelected.filter((i) => i !== action.optionIndex)
          : [...prevSelected, action.optionIndex].sort((a, b) => a - b)
      } else {
        nextSelected = [action.optionIndex]
      }

      // In practice mode with single-select, selecting immediately checks the answer.
      const autoSubmit = state.config.mode === 'practice' && !q.multiSelect
      const nextRecord: AnswerRecord = {
        selected: nextSelected,
        submitted: autoSubmit,
        correct: isSelectionCorrect(q, nextSelected),
      }
      return {
        ...state,
        answers: { ...state.answers, [q.id]: nextRecord },
      }
    }

    case 'SUBMIT_CURRENT': {
      if (state.phase !== 'active') return state
      const q = state.questions[state.currentIndex]
      if (!q) return state
      const existing = state.answers[q.id]
      if (!existing || existing.selected.length === 0 || existing.submitted) return state
      return {
        ...state,
        answers: {
          ...state.answers,
          [q.id]: {
            ...existing,
            submitted: true,
            correct: isSelectionCorrect(q, existing.selected),
          },
        },
      }
    }

    case 'NEXT': {
      if (state.phase !== 'active') return state
      if (state.currentIndex >= state.questions.length - 1) return state
      return { ...state, currentIndex: state.currentIndex + 1 }
    }

    case 'PREV': {
      if (state.phase !== 'active') return state
      if (state.currentIndex <= 0) return state
      return { ...state, currentIndex: state.currentIndex - 1 }
    }

    case 'JUMP': {
      if (state.phase !== 'active') return state
      if (action.index < 0 || action.index >= state.questions.length) return state
      return { ...state, currentIndex: action.index }
    }

    case 'TOGGLE_FLAG': {
      if (state.phase !== 'active') return state
      const q = state.questions[state.currentIndex]
      if (!q) return state
      return {
        ...state,
        flagged: { ...state.flagged, [q.id]: !state.flagged[q.id] },
      }
    }

    case 'FINISH': {
      if (state.phase !== 'active') return state
      const now = action.now ?? Date.now()
      const finalAnswers: Record<string, AnswerRecord> = {}
      for (const q of state.questions) {
        const ans = state.answers[q.id]
        if (ans) {
          finalAnswers[q.id] = {
            ...ans,
            submitted: true,
            correct: isSelectionCorrect(q, ans.selected),
          }
        }
      }
      const result = scoreExam(state.questions, finalAnswers, state.config.mode)
      const review: ReviewExamSession = {
        phase: 'review',
        id: state.id,
        config: state.config,
        questions: state.questions,
        answers: finalAnswers,
        flagged: state.flagged,
        startedAt: state.startedAt,
        finishedAt: now,
        ...result,
      }
      return review
    }

    default: {
      const unhandled: never = action
      return unhandled
    }
  }
}
