import { shuffle } from './exam-engine'
import type { ChoiceId, DrillItem } from './lesson-drill'

export const dailyPrefix = 'protocol-clase-b:daily:v1:'

export function localDay(now: Date) {
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join(
    '-'
  )
}

export interface DailyReview {
  day: string
  questions: { id: string; order: ChoiceId[]; choice?: ChoiceId }[]
  index: number
}

export function eligibleItems(pool: readonly DrillItem[], read: Record<string, boolean>) {
  return pool.filter((item) => read[item.lessonId] === true)
}

export function startDaily(
  day: string,
  pool: readonly DrillItem[],
  read: Record<string, boolean>,
  previous?: DailyReview,
  rng = Math.random
): DailyReview | undefined {
  if (previous?.day === day) return previous
  const remaining = shuffle(eligibleItems(pool, read), rng)
  if (!remaining.length) return
  const recent = new Set(previous?.questions.map((q) => q.id))
  const missed = new Set<string>()
  for (const q of previous?.questions ?? []) {
    const item = pool.find((item) => item.id === q.id)
    if (item && q.choice && q.choice !== item.correctId) missed.add(item.conceptId)
  }
  const concepts = new Set<string>()
  const lessons = new Set<string>()
  const questions: DailyReview['questions'] = []
  // Random tie order, then prefer fresh IDs, distinct concepts, mistakes and different lessons.
  const rank = (q: DrillItem) =>
    8 * Number(!recent.has(q.id)) +
    4 * Number(!concepts.has(q.conceptId)) +
    2 * Number(missed.has(q.conceptId)) +
    Number(!lessons.has(q.lessonId))
  while (remaining.length && questions.length < 5) {
    const best = remaining.reduce((a, b) => (rank(b) > rank(a) ? b : a))
    remaining.splice(remaining.indexOf(best), 1)
    concepts.add(best.conceptId)
    lessons.add(best.lessonId)
    questions.push({ id: best.id, order: shuffle<ChoiceId>(['a', 'b', 'c'], rng) })
  }
  return { day, questions, index: 0 }
}

export function updateDaily(review: DailyReview, action: ChoiceId | 'next'): DailyReview {
  const current = review.questions[review.index]
  if (action === 'next') {
    if (!current.choice || review.index + 1 >= review.questions.length) return review
    return { ...review, index: review.index + 1 }
  }
  if (current.choice) return review
  return { ...review, questions: review.questions.map((q) => (q === current ? { ...q, choice: action } : q)) }
}

export function parseDaily(raw: string, day: string, pool: readonly DrillItem[]): DailyReview | undefined {
  try {
    const data = JSON.parse(raw)
    if (
      data.day !== day ||
      !Array.isArray(data.questions) ||
      !Number.isInteger(data.index) ||
      data.index < 0 ||
      data.index >= data.questions.length ||
      data.questions.length > 5
    )
      return
    const ids = new Set<string>()
    const questions: DailyReview['questions'] = []
    for (const q of data.questions) {
      if (
        ids.has(q.id) ||
        !pool.some((item) => item.id === q.id) ||
        !Array.isArray(q.order) ||
        q.order.length !== 3 ||
        !['a', 'b', 'c'].every((id) => q.order.includes(id))
      )
        return
      if (q.choice !== undefined && (!q.order.includes(q.choice) || questions.length > data.index)) return
      if (q.choice === undefined && questions.length < data.index) return
      ids.add(q.id)
      questions.push({ id: q.id, order: q.order, choice: q.choice })
    }
    return { day, questions, index: data.index }
  } catch {
    return
  }
}
