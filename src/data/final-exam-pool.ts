import type { Question } from '@/types/exam'

export interface VettedFinalExamItem extends Question {
  reviewed: true
  rightsCleared: true
  manualEdition: string
}

// The original pool still needs an explicit item-by-item final-exam approval.
// In particular, regulatory items cannot be cleared by mapping a boolean over the bank.
export const FINAL_EXAM_POOL: readonly VettedFinalExamItem[] = []
