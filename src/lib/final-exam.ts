import { TOPIC_MAP, TOPICS } from '@/data/topics'
import type { VettedFinalExamItem } from '@/data/final-exam-pool'
import {
  computeTopicBreakdown,
  OFFICIAL_DOUBLE_POINT_COUNT,
  OFFICIAL_EXAM_QUESTIONS,
  shuffle,
} from '@/lib/exam-engine'
import type { AnswerRecord, Question, TopicSlug } from '@/types/exam'

export const FINAL_REQUIRED_TOTAL = OFFICIAL_EXAM_QUESTIONS
export const FINAL_REQUIRED_DOUBLE = OFFICIAL_DOUBLE_POINT_COUNT
export const FINAL_REQUIRED_SINGLE = OFFICIAL_EXAM_QUESTIONS - OFFICIAL_DOUBLE_POINT_COUNT

export interface FinalExamPoolReadiness {
  ready: boolean
  totalCount: number
  singleCount: number
  doubleCount: number
  requiredTotal: number
  requiredSingle: number
  requiredDouble: number
  coveredChapters: number[]
  missingChapters: number[]
  reasons: string[]
}

function isEligibleFinalItem(item: VettedFinalExamItem): boolean {
  if (!item.reviewed || !item.rightsCleared) return false
  if (!item.prompt.trim() || item.options.length < 3) return false
  if (item.correctIndices.length === 0) return false
  if (!item.correctIndices.every((idx) => Number.isInteger(idx) && idx >= 0 && idx < item.options.length)) return false
  const meta = TOPIC_MAP[item.topic]
  if (!meta || meta.chapter !== item.chapter) return false
  return true
}

export function evaluateFinalExamPool(pool: readonly VettedFinalExamItem[]): FinalExamPoolReadiness {
  const eligible = pool.filter(isEligibleFinalItem)
  const doubleCount = eligible.filter((q) => q.doublePoints).length
  const singleCount = eligible.length - doubleCount
  const chapterSet = new Set(eligible.map((q) => q.chapter))
  const coveredChapters = TOPICS.map((t) => t.chapter).filter((ch) => chapterSet.has(ch))
  const missingChapters = TOPICS.map((t) => t.chapter).filter((ch) => !chapterSet.has(ch))

  const reasons: string[] = []
  if (singleCount < FINAL_REQUIRED_SINGLE) {
    reasons.push(`Faltan ${FINAL_REQUIRED_SINGLE - singleCount} preguntas simples validadas (mín. ${FINAL_REQUIRED_SINGLE}).`)
  }
  if (doubleCount < FINAL_REQUIRED_DOUBLE) {
    reasons.push(`Faltan ${FINAL_REQUIRED_DOUBLE - doubleCount} preguntas de doble puntaje validadas (mín. ${FINAL_REQUIRED_DOUBLE}).`)
  }
  if (missingChapters.length > 0) {
    reasons.push(`Sin cobertura validada en capítulo(s): ${missingChapters.join(', ')}.`)
  }

  return {
    ready: reasons.length === 0,
    totalCount: eligible.length,
    singleCount,
    doubleCount,
    requiredTotal: FINAL_REQUIRED_TOTAL,
    requiredSingle: FINAL_REQUIRED_SINGLE,
    requiredDouble: FINAL_REQUIRED_DOUBLE,
    coveredChapters,
    missingChapters,
    reasons,
  }
}

export function shuffleQuestionOptions<T extends Question>(question: T, rng: () => number = Math.random): T {
  const order = shuffle(
    question.options.map((_, idx) => idx),
    rng
  )
  const reverse = new Map<number, number>()
  order.forEach((origIdx, displayIdx) => reverse.set(origIdx, displayIdx))

  return {
    ...question,
    options: order.map((origIdx) => question.options[origIdx]!),
    correctIndices: question.correctIndices.map((origIdx) => reverse.get(origIdx)!).sort((a, b) => a - b),
    optionExplanations: question.optionExplanations
      ? order.map((origIdx) => question.optionExplanations![origIdx] ?? '')
      : question.optionExplanations,
  }
}

export function buildFinalExamQuestions(
  pool: readonly VettedFinalExamItem[],
  rng: () => number = Math.random
): Question[] {
  const readiness = evaluateFinalExamPool(pool)
  if (!readiness.ready) return []

  const eligible = shuffle(pool.filter(isEligibleFinalItem), rng)
  const picked: VettedFinalExamItem[] = []
  const pickedIds = new Set<string>()
  let doubleCount = 0
  let singleCount = 0

  // 1. Guarantee at least one vetted question from each of the 9 chapters.
  for (const topic of TOPICS) {
    const chapterItems = eligible.filter((q) => q.chapter === topic.chapter && !pickedIds.has(q.id))
    const candidate =
      doubleCount >= FINAL_REQUIRED_DOUBLE
        ? chapterItems.find((q) => !q.doublePoints) ?? chapterItems[0]
        : singleCount >= FINAL_REQUIRED_SINGLE
          ? chapterItems.find((q) => q.doublePoints) ?? chapterItems[0]
          : chapterItems[0]
    if (!candidate) return []
    picked.push(candidate)
    pickedIds.add(candidate.id)
    if (candidate.doublePoints) doubleCount += 1
    else singleCount += 1
  }

  // 2. Fill remaining double-point quota (3 total).
  for (const q of eligible) {
    if (doubleCount >= FINAL_REQUIRED_DOUBLE) break
    if (pickedIds.has(q.id) || !q.doublePoints) continue
    picked.push(q)
    pickedIds.add(q.id)
    doubleCount += 1
  }

  // 3. Fill remaining single-point quota (32 total -> 35 questions, 38 pts max).
  for (const q of eligible) {
    if (picked.length >= FINAL_REQUIRED_TOTAL) break
    if (pickedIds.has(q.id) || q.doublePoints) continue
    picked.push(q)
    pickedIds.add(q.id)
    singleCount += 1
  }

  if (picked.length !== FINAL_REQUIRED_TOTAL || doubleCount !== FINAL_REQUIRED_DOUBLE) {
    return []
  }

  return shuffle(picked, rng).map((q) => shuffleQuestionOptions(q, rng))
}

export function getWeakTopicsFromAttempt(
  questions: readonly Question[],
  answers: Record<string, AnswerRecord>
): TopicSlug[] {
  return computeTopicBreakdown(questions, answers)
    .filter((b) => b.correct < b.total)
    .map((b) => b.topic)
}
