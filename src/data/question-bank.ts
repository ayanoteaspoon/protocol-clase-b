import { CONCEPT_BANK } from './concept-bank'
import type { Question, TopicSlug } from '@/types/exam'

export const QUESTIONS: Question[] = CONCEPT_BANK

export const QUESTION_COUNTS_BY_TOPIC: Record<TopicSlug | 'all', number> = QUESTIONS.reduce(
  (acc, q) => {
    acc.all += 1
    acc[q.topic] = (acc[q.topic] ?? 0) + 1
    return acc
  },
  {
    all: 0,
    'siniestros-transito': 0,
    'principios-conduccion': 0,
    'convivencia-vial': 0,
    'persona-transito': 0,
    'usuarios-vulnerables': 0,
    'normas-circulacion': 0,
    'circunstancias-especiales': 0,
    'conduccion-eficiente': 0,
    'informaciones-importantes': 0,
  } as Record<TopicSlug | 'all', number>
)

export const DOUBLE_POINT_COUNT = QUESTIONS.filter((q) => q.doublePoints).length
export const SIGN_QUESTION_COUNT = QUESTIONS.filter((q) => q.visualKind === 'sign').length
export const IMAGE_QUESTION_COUNT = QUESTIONS.filter((q) => q.image !== null).length
export const AI_GENERATED_COUNT = QUESTIONS.filter((q) => q.source === 'generated').length
