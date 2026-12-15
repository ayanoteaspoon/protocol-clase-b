import type { StudyChapter, StudyLesson } from '@/types/exam'

export const CHECKPOINT_SIZE = 8

export type StepXPercent = 28 | 50 | 72

export type NextPathStep =
  | { kind: 'lesson'; chapter: StudyChapter; lesson: StudyLesson; lessonIndex: number }
  | { kind: 'boss-quiz'; chapter: StudyChapter }
  | { kind: 'final-exam' }
  | { kind: 'complete' }

const WINDING_X_PATTERN: readonly StepXPercent[] = [50, 28, 50, 72]

/** Returns the winding horizontal anchor percentage: center -> left -> center -> right. */
export function getStepXPercent(index: number): StepXPercent {
  return WINDING_X_PATTERN[((index % WINDING_X_PATTERN.length) + WINDING_X_PATTERN.length) % WINDING_X_PATTERN.length]!
}

/** Matches CONASET page range strings like "50–53", "70, 73–75", "87–89, 96–98". */
export function pageInRange(page: number, rangeStr: string): boolean {
  for (const part of rangeStr.split(',')) {
    const clean = part.trim()
    const m = clean.match(/^(\d+)\s*[–-]\s*(\d+)$/)
    if (m) {
      const a = Number(m[1])
      const b = Number(m[2])
      if (page >= a && page <= b) return true
    } else if (/^\d+$/.test(clean) && Number(clean) === page) {
      return true
    }
  }
  return false
}

export function findLessonForTargetPage(
  chapters: StudyChapter[],
  chapterNum: number,
  targetPage: number
): { chapter: StudyChapter; lessonIndex: number } {
  const preferred = chapters.find((c) => c.chapter === chapterNum) ?? chapters[0]!
  const hitInChapter = preferred.lessons.findIndex((l) => pageInRange(targetPage, l.pages))
  if (hitInChapter >= 0) {
    return { chapter: preferred, lessonIndex: hitInChapter }
  }

  for (const ch of chapters) {
    const hit = ch.lessons.findIndex((l) => pageInRange(targetPage, l.pages))
    if (hit >= 0) {
      return { chapter: ch, lessonIndex: hit }
    }
  }

  return { chapter: preferred, lessonIndex: 0 }
}

/** Keep free-mode and legacy passes saved, but only unlock through fully completed chapters. */
export function getGuidedPasses(
  chapters: StudyChapter[],
  readLessons: Record<string, boolean>,
  passedChapters: Record<number, boolean>
): Record<number, boolean> {
  const passes: Record<number, boolean> = {}
  for (const chapter of chapters) {
    if (!passedChapters[chapter.chapter] || !chapter.lessons.every((lesson) => readLessons[lesson.id])) break
    passes[chapter.chapter] = true
  }
  return passes
}

export function isChapterUnlocked(
  chapterNum: number,
  passedChapters: Record<number, boolean>,
  freeMode: boolean
): boolean {
  if (!Number.isInteger(chapterNum) || chapterNum < 1) return false
  if (freeMode) return true
  for (let previous = 1; previous < chapterNum; previous++) {
    if (!passedChapters[previous]) return false
  }
  return true
}

export function isLessonUnlocked(
  chapter: StudyChapter,
  lessonIndex: number,
  readLessons: Record<string, boolean>,
  passedChapters: Record<number, boolean>,
  freeMode: boolean
): boolean {
  if (!chapter.lessons[lessonIndex]) return false
  if (freeMode) return true
  return (
    isChapterUnlocked(chapter.chapter, passedChapters, false) &&
    chapter.lessons.slice(0, lessonIndex).every((lesson) => readLessons[lesson.id])
  )
}

export function isChapterBossUnlocked(
  chapter: StudyChapter,
  readLessons: Record<string, boolean>,
  passedChapters: Record<number, boolean>,
  freeMode: boolean
): boolean {
  if (freeMode) return true
  if (!isChapterUnlocked(chapter.chapter, passedChapters, false)) return false
  return chapter.lessons.every((l) => Boolean(readLessons[l.id]))
}

export function isFinalExamUnlocked(
  chapters: StudyChapter[],
  readLessons: Record<string, boolean>,
  passedChapters: Record<number, boolean>
): boolean {
  const passes = getGuidedPasses(chapters, readLessons, passedChapters)
  return chapters.every((ch) => Boolean(passes[ch.chapter]))
}

export function getRemainingChaptersForFinal(
  chapters: StudyChapter[],
  readLessons: Record<string, boolean>,
  passedChapters: Record<number, boolean>
): number[] {
  const passes = getGuidedPasses(chapters, readLessons, passedChapters)
  return chapters.filter((ch) => !passes[ch.chapter]).map((ch) => ch.chapter)
}

export function getNextPathStep(
  chapters: StudyChapter[],
  readLessons: Record<string, boolean>,
  passedChapters: Record<number, boolean>,
  finalExamPassed = false
): NextPathStep {
  for (const ch of chapters) {
    const unreadIdx = ch.lessons.findIndex((l) => !readLessons[l.id])
    if (unreadIdx >= 0) {
      return { kind: 'lesson', chapter: ch, lesson: ch.lessons[unreadIdx]!, lessonIndex: unreadIdx }
    }
    if (!passedChapters[ch.chapter]) return { kind: 'boss-quiz', chapter: ch }
  }

  return finalExamPassed ? { kind: 'complete' } : { kind: 'final-exam' }
}
