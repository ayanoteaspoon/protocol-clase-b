import { describe, expect, it } from 'vitest'
import { FINAL_EXAM_POOL, type VettedFinalExamItem } from '@/data/final-exam-pool'
import { TOPICS } from '@/data/topics'
import {
  examReducer,
  OFFICIAL_DOUBLE_POINT_COUNT,
  OFFICIAL_EXAM_QUESTIONS,
  OFFICIAL_MAX_SCORE,
  OFFICIAL_PASS_SCORE,
  OFFICIAL_TIME_LIMIT_SEC,
  scoreExam,
} from '@/lib/exam-engine'
import {
  buildFinalExamQuestions,
  evaluateFinalExamPool,
  getWeakTopicsFromAttempt,
  shuffleQuestionOptions,
} from '@/lib/final-exam'
import type { ExamConfig, ExamState } from '@/types/exam'

function makeFixturePool(): VettedFinalExamItem[] {
  const items: VettedFinalExamItem[] = []
  // 4 single-point items per chapter = 36 single-point, plus 1 double-point in chapters 4, 5, 6, 9 = 4 double-point.
  for (const topic of TOPICS) {
    for (let i = 1; i <= 4; i++) {
      items.push({
        id: `fixture-s-${topic.chapter}-${i}`,
        source: 'generated',
        topic: topic.slug,
        chapter: topic.chapter,
        prompt: `Pregunta simple ${i} del capítulo ${topic.chapter}`,
        options: ['Opción A (correcta)', 'Opción B', 'Opción C', 'Opción D'],
        correctIndices: [0],
        multiSelect: false,
        doublePoints: false,
        image: null,
        explanation: `Explicación capítulo ${topic.chapter}`,
        optionExplanations: ['Correcta por definición', 'Incorrecta B', 'Incorrecta C', 'Incorrecta D'],
        manualPage: 10 + topic.chapter,
        manualExcerpt: `Cita del manual cap. ${topic.chapter}`,
        reviewed: true,
        rightsCleared: true,
        manualEdition: 'CONASET 2026-02',
      })
    }
    if ([4, 5, 6, 9].includes(topic.chapter)) {
      items.push({
        id: `fixture-d-${topic.chapter}`,
        source: 'generated',
        topic: topic.slug,
        chapter: topic.chapter,
        prompt: `Pregunta doble puntaje del capítulo ${topic.chapter}`,
        options: ['Distractor 1', 'Clave correcta ×2', 'Distractor 2', 'Distractor 3'],
        correctIndices: [1],
        multiSelect: false,
        doublePoints: true,
        image: null,
        explanation: `Explicación ×2 capítulo ${topic.chapter}`,
        optionExplanations: ['Falsa 1', 'Correcta ×2', 'Falsa 2', 'Falsa 3'],
        manualPage: 50 + topic.chapter,
        manualExcerpt: `Cita ×2 cap. ${topic.chapter}`,
        reviewed: true,
        rightsCleared: true,
        manualEdition: 'CONASET 2026-02',
      })
    }
  }
  return items
}

function seededRng(seed = 42) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

describe('final exam pool gate and engine (CB-14 / CB-15)', () => {
  it('keeps the final exam honestly gated pending explicit regulatory approval', () => {
    expect(FINAL_EXAM_POOL).toEqual([])
    expect(evaluateFinalExamPool(FINAL_EXAM_POOL).ready).toBe(false)
    expect(buildFinalExamQuestions(FINAL_EXAM_POOL)).toEqual([])
  })

  it('rejects pools with missing chapters or insufficient double/single counts', () => {
    const partial = makeFixturePool().filter((q) => q.chapter !== 3)
    const readiness = evaluateFinalExamPool(partial)
    expect(readiness.ready).toBe(false)
    expect(readiness.missingChapters).toEqual([3])
    expect(buildFinalExamQuestions(partial)).toEqual([])
  })

  it('draws 35 questions covering all 9 chapters with 3 double-point items and shuffles choices stably', () => {
    const fixture = makeFixturePool()
    expect(evaluateFinalExamPool(fixture).ready).toBe(true)

    const picked = buildFinalExamQuestions(fixture, seededRng(7))
    expect(picked).toHaveLength(OFFICIAL_EXAM_QUESTIONS)
    expect(picked.filter((q) => q.doublePoints)).toHaveLength(OFFICIAL_DOUBLE_POINT_COUNT)
    const covered = new Set(picked.map((q) => q.chapter))
    expect(covered.size).toBe(9)

    const { maxScore, passThreshold } = scoreExam(picked, {}, 'official')
    expect(maxScore).toBe(OFFICIAL_MAX_SCORE)
    expect(passThreshold).toBe(OFFICIAL_PASS_SCORE)
  })

  it('remaps correctIndices and optionExplanations when shuffling options', () => {
    const fixture = makeFixturePool()[0]!
    const shuffled = shuffleQuestionOptions(fixture, seededRng(13))
    const newCorrectIdx = shuffled.correctIndices[0]!
    expect(shuffled.options[newCorrectIdx]).toBe('Opción A (correcta)')
    expect(shuffled.optionExplanations?.[newCorrectIdx]).toBe('Correcta por definición')
  })

  it('supports fail-then-retry and pass in examReducer with weak topic tracking', () => {
    const fixture = makeFixturePool()
    const questions = buildFinalExamQuestions(fixture, seededRng(99))
    const config: ExamConfig = {
      mode: 'official',
      kind: 'final-exam',
      topic: 'all',
      filter: 'all',
      count: OFFICIAL_EXAM_QUESTIONS,
      title: 'Simulacro final · formato CONASET',
    }

    // Attempt 1: fail (answer all wrong)
    let state: ExamState = examReducer({ phase: 'idle' }, { type: 'START', config, questions, now: 1000 })
    if (state.phase !== 'active') throw new Error('expected active')
    expect(state.timeLimitSec).toBe(OFFICIAL_TIME_LIMIT_SEC)

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]!
      const wrongIdx = q.options.findIndex((_, idx) => !q.correctIndices.includes(idx))
      state = examReducer(state, { type: 'SELECT_OPTION', optionIndex: wrongIdx })
      if (i < questions.length - 1) state = examReducer(state, { type: 'NEXT' })
    }
    state = examReducer(state, { type: 'FINISH', now: 2000 })
    if (state.phase !== 'review') throw new Error('expected review')
    expect(state.passed).toBe(false)
    expect(state.score).toBe(0)
    expect(getWeakTopicsFromAttempt(state.questions, state.answers)).toHaveLength(9)

    // Attempt 2: pass (answer all right)
    const retryQuestions = buildFinalExamQuestions(fixture, seededRng(100))
    let retryState: ExamState = examReducer(
      { phase: 'idle' },
      { type: 'START', config, questions: retryQuestions, now: 3000 }
    )
    for (let i = 0; i < retryQuestions.length; i++) {
      const q = retryQuestions[i]!
      retryState = examReducer(retryState, { type: 'SELECT_OPTION', optionIndex: q.correctIndices[0]! })
      if (i < retryQuestions.length - 1) retryState = examReducer(retryState, { type: 'NEXT' })
    }
    retryState = examReducer(retryState, { type: 'FINISH', now: 4000 })
    if (retryState.phase !== 'review') throw new Error('expected review')
    expect(retryState.passed).toBe(true)
    expect(retryState.score).toBe(OFFICIAL_MAX_SCORE)
    expect(getWeakTopicsFromAttempt(retryState.questions, retryState.answers)).toEqual([])
  })
})
