import { describe, expect, it } from 'vitest'
import { parseProgress } from '../use-exam-progress'

describe('parseProgress', () => {
  it('returns empty progress for null, malformed JSON, arrays, or primitives', () => {
    for (const bad of [null, '', '{not-json', 'null', '[]', '123', '"str"']) {
      expect(parseProgress(bad)).toEqual({
        questions: {},
        bookmarks: {},
        history: [],
        streak: 0,
        bestStreak: 0,
        readPages: {},
        readLessons: {},
        passedChapters: {},
      })
    }
  })

  it('preserves valid data and old records without finalExam while dropping malformed nested entries', () => {
    const raw = JSON.stringify({
      questions: {
        q1: { attempts: 3, correct: 2, lastCorrect: true, lastAnsweredAt: 1000 },
        qBadNull: null,
        qBadTypes: { attempts: '3', correct: 1, lastCorrect: true, lastAnsweredAt: 1000 },
        qOverCorrect: { attempts: 2, correct: 5, lastCorrect: true, lastAnsweredAt: 1000 },
      },
      bookmarks: { q1: true, bad: 'yes' },
      history: [
        {
          id: 'h1',
          mode: 'practice',
          title: 'Práctica',
          score: 8,
          maxScore: 10,
          passed: true,
          questionCount: 10,
          durationSec: 120,
          finishedAt: 2000,
        },
        null,
        { id: 'hBad', mode: 'unknown', title: 'Bad', score: 1, maxScore: 1, passed: true, questionCount: 1, durationSec: 1, finishedAt: 1 },
      ],
      streak: 4,
      bestStreak: 2,
      readPages: { '12': true, bad: true, '15': 'yes' },
      readLessons: { 'ch1-l1': true, 'ch1-l2': 1 },
      passedChapters: { '1': true, nope: true },
      finalExam: null,
    })

    const parsed = parseProgress(raw)
    expect(parsed.questions).toEqual({
      q1: { attempts: 3, correct: 2, lastCorrect: true, lastAnsweredAt: 1000 },
      qOverCorrect: { attempts: 2, correct: 2, lastCorrect: true, lastAnsweredAt: 1000 },
    })
    expect(parsed.bookmarks).toEqual({ q1: true })
    expect(parsed.history).toHaveLength(1)
    expect(parsed.history[0]?.id).toBe('h1')
    expect(parsed.streak).toBe(4)
    expect(parsed.bestStreak).toBe(4)
    expect(parsed.readPages).toEqual({ 12: true })
    expect(parsed.readLessons).toEqual({ 'ch1-l1': true })
    expect(parsed.passedChapters).toEqual({ 1: true })
    expect(parsed.finalExam).toBeUndefined()
  })

  it('sanitizes finalExam and filters invalid weakTopics', () => {
    const raw = JSON.stringify({
      finalExam: {
        passed: false,
        bestScore: 30,
        maxScore: 38,
        lastScore: 30,
        lastPassed: false,
        lastFinishedAt: 5000,
        attempts: 1,
        weakTopics: ['normas-circulacion', 'not-a-topic', 42],
      },
    })
    const parsed = parseProgress(raw)
    expect(parsed.finalExam).toEqual({
      passed: false,
      bestScore: 30,
      maxScore: 38,
      lastScore: 30,
      lastPassed: false,
      lastFinishedAt: 5000,
      attempts: 1,
      weakTopics: ['normas-circulacion'],
    })
  })
})
