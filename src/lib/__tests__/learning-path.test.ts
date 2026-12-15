import { describe, expect, it } from 'vitest'
import { QUESTIONS } from '@/data/question-bank'
import rawLessons from '@/data/lessons.json'
import {
  CHECKPOINT_SIZE,
  findLessonForTargetPage,
  getGuidedPasses,
  getNextPathStep,
  getRemainingChaptersForFinal,
  isChapterBossUnlocked,
  isChapterUnlocked,
  isFinalExamUnlocked,
  isLessonUnlocked,
} from '@/lib/learning-path'
import type { StudyChapter } from '@/types/exam'

const chapters = rawLessons as StudyChapter[]
const [first, second, third] = chapters

describe('guided learning path', () => {
  it('has enough chapter-specific reinforcement questions for every checkpoint', () => {
    for (const ch of chapters) {
      const pool = QUESTIONS.filter((q) => q.source === 'generated' && q.topic === ch.topic)
      expect(pool.length).toBeGreaterThanOrEqual(CHECKPOINT_SIZE)
      expect(pool.every((q) => q.chapter === ch.chapter)).toBe(true)
    }
  })

  it('visits every lesson and checkpoint in order before completing the course', () => {
    const read: Record<string, boolean> = {}
    const passed: Record<number, boolean> = {}
    for (const chapter of chapters) {
      expect(isChapterUnlocked(chapter.chapter, passed, false)).toBe(true)
      for (const [lessonIndex, lesson] of chapter.lessons.entries()) {
        expect(getNextPathStep(chapters, read, passed)).toEqual({ kind: 'lesson', chapter, lesson, lessonIndex })
        expect(isLessonUnlocked(chapter, lessonIndex, read, passed, false)).toBe(true)
        expect(isLessonUnlocked(chapter, lessonIndex + 1, read, passed, false)).toBe(false)
        expect(isChapterBossUnlocked(chapter, read, passed, false)).toBe(false)
        read[lesson.id] = true
      }
      expect(getNextPathStep(chapters, read, passed)).toEqual({ kind: 'boss-quiz', chapter })
      expect(isChapterBossUnlocked(chapter, read, passed, false)).toBe(true)
      expect(isChapterUnlocked(chapter.chapter + 1, passed, false)).toBe(false)
      expect(isFinalExamUnlocked(chapters, read, passed)).toBe(false)
      expect(getRemainingChaptersForFinal(chapters, read, passed)).toContain(chapter.chapter)
      passed[chapter.chapter] = true
    }
    expect(isFinalExamUnlocked(chapters, read, passed)).toBe(true)
    expect(getRemainingChaptersForFinal(chapters, read, passed)).toEqual([])
    expect(getNextPathStep(chapters, read, passed)).toEqual({ kind: 'final-exam' })
    expect(getNextPathStep(chapters, read, passed, true)).toEqual({ kind: 'complete' })
  })

  it('allows free exploration without skipping gaps when guided mode resumes', () => {
    const read = { [second.lessons[1].id]: true }
    const passed = { 2: true }
    expect(isChapterUnlocked(third.chapter, passed, true)).toBe(true)
    expect(isLessonUnlocked(second, 2, read, passed, true)).toBe(true)
    expect(isChapterBossUnlocked(second, read, passed, true)).toBe(true)
    expect(isChapterUnlocked(third.chapter, passed, false)).toBe(false)
    expect(isLessonUnlocked(second, 1, read, passed, false)).toBe(false)
    expect(isChapterBossUnlocked(second, read, passed, false)).toBe(false)
    expect(isLessonUnlocked(second, 2, read, { 1: true }, false)).toBe(false)
    expect(isLessonUnlocked(second, -1, read, passed, true)).toBe(false)
    expect(getNextPathStep(chapters, read, passed)).toMatchObject({ kind: 'lesson', lesson: first.lessons[0] })
  })

  it('resumes missing reading before honoring a legacy pass and preserves completed work', () => {
    const read: Record<string, boolean> = { [first.lessons[1].id]: true }
    const passed = { 1: true, 2: true }
    expect(getGuidedPasses(chapters, read, passed)).toEqual({})
    expect(getNextPathStep(chapters, read, passed)).toMatchObject({ kind: 'lesson', lesson: first.lessons[0] })
    expect(isChapterBossUnlocked(first, read, passed, false)).toBe(false)
    read[first.lessons[0].id] = true
    expect(getGuidedPasses(chapters, read, passed)).toEqual({ 1: true })
    expect(getNextPathStep(chapters, read, passed)).toMatchObject({ kind: 'lesson', lesson: second.lessons[0] })
    expect(passed).toEqual({ 1: true, 2: true })
  })

  it('resolves non-contiguous page references even when the question has a different chapter', () => {
    expect(findLessonForTargetPage(chapters, 1, 169)).toEqual({ chapter: chapters[8], lessonIndex: 1 })
    expect(findLessonForTargetPage(chapters, 2, 999)).toEqual({ chapter: second, lessonIndex: 0 })
  })
})
