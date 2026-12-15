import { shuffle } from './exam-engine'

export type ChoiceId = 'a' | 'b' | 'c'

export interface DrillItem {
  id: string
  lessonId: string
  conceptId: string
  page: number
  section: string
  prompt: string
  image?: string | null
  imageAlt?: string | null
  options: Record<ChoiceId, string>
  correctId: ChoiceId
  why: string
}

export interface DrillQuestion {
  item: DrillItem
  order: ChoiceId[]
}

// Enumerate small pairs once. Prefer unseen questions, then different concepts.
// A uniform draw among ties needs no rejection loop, even with a tiny pool.
export function drawDrill(
  pool: readonly DrillItem[],
  lessonId: string,
  previous: readonly string[] = [],
  pick = Math.random,
  position = Math.random
): DrillQuestion[] {
  const items = pool.filter((item) => item.lessonId === lessonId)
  const pairs: DrillItem[][] = []
  let best = -1
  for (const [i, first] of items.entries()) {
    for (const second of items.slice(i + 1)) {
      const pair = [first, second]
      const fresh = pair.filter((item) => !previous.includes(item.id)).length
      const score = 2 * fresh + Number(first.conceptId !== second.conceptId)
      if (score < best) continue
      if (score > best) pairs.length = 0
      best = score
      pairs.push(pair)
    }
  }
  const selected = pairs[Math.floor(pick() * pairs.length)] ?? []
  return shuffle(selected, pick).map((item) => ({
    item,
    order: shuffle<ChoiceId>(['a', 'b', 'c'], position),
  }))
}

export function gradeChoice(item: DrillItem, choice: ChoiceId) {
  return { correct: choice === item.correctId, answer: item.options[item.correctId], why: item.why }
}
