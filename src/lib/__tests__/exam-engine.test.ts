import { describe, expect, it } from 'vitest'
import {
  buildOfficialExamQuestions,
  examReducer,
  isSelectionCorrect,
  OFFICIAL_DOUBLE_POINT_COUNT,
  OFFICIAL_EXAM_QUESTIONS,
  OFFICIAL_MAX_SCORE,
  scoreExam,
} from '@/lib/exam-engine'
import { QUESTIONS } from '@/data/question-bank'
import type { ExamConfig, ExamState, Question } from '@/types/exam'

const sampleQuestions: Question[] = [
  {
    id: 'q1',
    source: 'conaset-2024',
    topic: 'normas-circulacion',
    chapter: 6,
    prompt: 'Single point question',
    options: ['A', 'B', 'C'],
    correctIndices: [1],
    multiSelect: false,
    doublePoints: false,
    image: null,
    explanation: null,
    manualPage: 80,
    manualExcerpt: 'Excerpt 1',
  },
  {
    id: 'q2',
    source: 'conaset-2024',
    topic: 'persona-transito',
    chapter: 4,
    prompt: 'Double point question',
    options: ['A', 'B', 'C'],
    correctIndices: [0],
    multiSelect: false,
    doublePoints: true,
    image: null,
    explanation: null,
    manualPage: 50,
    manualExcerpt: 'Excerpt 2',
  },
  {
    id: 'q3',
    source: 'conaset-classic',
    topic: 'principios-conduccion',
    chapter: 2,
    prompt: 'Multi-select question',
    options: ['A', 'B', 'C', 'D'],
    correctIndices: [0, 2],
    multiSelect: true,
    doublePoints: false,
    image: null,
    explanation: 'Both A and C',
    manualPage: 15,
    manualExcerpt: 'Excerpt 3',
  },
]

describe('exam-engine state machine', () => {
  it('refuses a scored official-format attempt without three approved double-point items and builds 35 when ready', () => {
    const insufficient = QUESTIONS.filter((q) => !q.doublePoints || q.id === 'cb-c05-sri-2')
    expect(buildOfficialExamQuestions(insufficient)).toEqual([])
    const picked = buildOfficialExamQuestions(QUESTIONS)
    expect(picked).toHaveLength(OFFICIAL_EXAM_QUESTIONS)
    expect(picked.filter((q) => q.doublePoints)).toHaveLength(OFFICIAL_DOUBLE_POINT_COUNT)
    expect(scoreExam(picked, {}, 'official').maxScore).toBe(OFFICIAL_MAX_SCORE)
  })

  it('auto-submits single-select in practice mode and locks further edits', () => {
    const config: ExamConfig = {
      mode: 'practice',
      topic: 'all',
      filter: 'all',
      count: 3,
      title: 'Practice',
    }
    let state: ExamState = { phase: 'idle' }
    state = examReducer(state, { type: 'START', config, questions: sampleQuestions, now: 1000 })
    expect(state.phase).toBe('active')

    state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: 1 })
    if (state.phase !== 'active') throw new Error('expected active')
    expect(state.answers.q1?.submitted).toBe(true)
    expect(state.answers.q1?.correct).toBe(true)

    // Subsequent click on locked practice question is ignored
    state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: 0 })
    if (state.phase !== 'active') throw new Error('expected active')
    expect(state.answers.q1?.selected).toEqual([1])
  })

  it('handles multi-select toggling and explicit submit before scoring double points', () => {
    const config: ExamConfig = {
      mode: 'practice',
      topic: 'all',
      filter: 'all',
      count: 3,
      title: 'Practice',
    }
    let state: ExamState = examReducer(
      { phase: 'idle' },
      { type: 'START', config, questions: sampleQuestions, now: 1000 }
    )
    state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: 1 }) // q1 correct (+1)
    state = examReducer(state, { type: 'NEXT' })
    state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: 0 }) // q2 double-point correct (+2)
    state = examReducer(state, { type: 'NEXT' })
    state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: 0 })
    state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: 2 })
    state = examReducer(state, { type: 'SUBMIT_CURRENT' }) // q3 multi-select correct (+1)
    state = examReducer(state, { type: 'FINISH', now: 5000 })

    expect(state.phase).toBe('review')
    if (state.phase !== 'review') throw new Error('expected review')
    expect(state.score).toBe(4)
    expect(state.maxScore).toBe(4)
    expect(state.passed).toBe(true)
  })

  it('rejects duplicate or out-of-range selections and prevents 0/0 passing', () => {
    const multi = sampleQuestions[2]!
    expect(isSelectionCorrect(multi, [0, 0])).toBe(false)
    expect(isSelectionCorrect(multi, [-1, 2])).toBe(false)
    expect(isSelectionCorrect(multi, [0, 99])).toBe(false)
    expect(isSelectionCorrect(multi, [0, 2])).toBe(true)

    expect(scoreExam([], {}, 'practice')).toEqual({
      score: 0,
      maxScore: 0,
      passThreshold: 0,
      passed: false,
    })

    const config: ExamConfig = {
      mode: 'practice',
      topic: 'all',
      filter: 'all',
      count: 1,
      title: 'Practice',
    }
    let state = examReducer({ phase: 'idle' }, { type: 'START', config, questions: [sampleQuestions[0]!], now: 1000 })
    state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: 99 })
    state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: -1 })
    if (state.phase !== 'active') throw new Error('expected active')
    expect(state.answers.q1).toBeUndefined()
  })
})
