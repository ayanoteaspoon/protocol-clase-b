import { CONCEPT_BANK } from './concept-bank'
import approvals from './final-approvals.json'
import type { Question } from '@/types/exam'

export interface VettedFinalExamItem extends Question {
  reviewed: true
  rightsCleared: true
  manualEdition: string
  section: string
  /** Evidence for this exact revision, including its point weight and rights review. */
  reviewRef: string
  reviewStatus: 'reviewed-original'
}

// Only the exact revisions signed off in final-approvals.json are eligible.
// The prebuild check also pins the source, editorial changes and SVG bytes.
export const FINAL_EXAM_POOL: readonly VettedFinalExamItem[] = approvals.flatMap((approval): VettedFinalExamItem[] => {
  const item = CONCEPT_BANK.find((q) => q.id === approval.id)
  if (!item || item.reviewStatus !== 'reviewed-original' || approval.decision !== 'aprobada') return []
  const index = 'ABCD'.indexOf(approval.key)
  if (index < 0 || item.correctIndices.length !== 1 || item.correctIndices[0] !== index) return []
  if (approval.points !== (item.doublePoints ? 2 : 1)) return []
  const expectedImage = approval.original === 'texto' ? null : `/visuals/${approval.original}.svg`
  if (item.image !== expectedImage) return []
  if (!approval.sha256 || !approval.section.trim() || !approval.explanation.trim()) return []

  return [
    {
      ...item,
      prompt: approval.prompt ?? item.prompt,
      options: item.options.map((text, i) => (i === index ? (approval.answer ?? text) : text)),
      explanation: approval.explanation,
      readerPage: item.manualPage,
      manualPage: approval.page,
      manualEdition: item.edition,
      section: approval.section,
      reviewStatus: item.reviewStatus,
      reviewRef: approval.id + '@' + approval.sha256,
      reviewed: true,
      rightsCleared: true,
    },
  ]
})
