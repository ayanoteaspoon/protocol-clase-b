import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import chapters from '@/data/lessons.json'
import { CONCEPT_BANK } from '@/data/concept-bank'
import { lessonDrills } from '@/data/lesson-drills'
import { QUESTIONS } from '@/data/question-bank'
import { filterPracticeQuestions } from '@/lib/exam-engine'
import { pageInRange } from '@/lib/learning-path'

const lessons = chapters.flatMap((c) => c.lessons)
const lessonMap = new Map(lessons.map((l) => [l.id, l]))

describe('released original concept bank', () => {
  it('publishes 239 original items covering all 60 concepts and holds unverified items', () => {
    expect(CONCEPT_BANK).toHaveLength(239)
    expect(CONCEPT_BANK.every((q) => q.reviewStatus === 'reviewed-original')).toBe(true)
    const byConcept = new Map<string, number>()
    for (const q of CONCEPT_BANK) {
      byConcept.set(q.conceptId, (byConcept.get(q.conceptId) ?? 0) + 1)
    }
    expect(byConcept.size).toBe(60)
    expect(CONCEPT_BANK.filter((q) => q.doublePoints).length).toBeGreaterThanOrEqual(3)
    for (const [conceptId, count] of byConcept) {
      expect(count, `${conceptId} should have a released variant`).toBeGreaterThanOrEqual(1)
    }
  })

  it('covers all 31 lessons with valid pages, unique IDs/prompts, and no legacy third-party sources', () => {
    expect(new Set(CONCEPT_BANK.map((q) => q.id)).size).toBe(CONCEPT_BANK.length)
    expect(new Set(CONCEPT_BANK.map((q) => q.prompt.trim().toLowerCase())).size).toBe(CONCEPT_BANK.length)
    expect(new Set(CONCEPT_BANK.map((q) => q.lessonId))).toEqual(new Set(lessons.map((l) => l.id)))
    expect(QUESTIONS.every((q) => q.source === 'generated')).toBe(true)

    for (const q of CONCEPT_BANK) {
      const lesson = lessonMap.get(q.lessonId)
      expect(lesson, `missing lesson ${q.lessonId}`).toBeDefined()
      expect(q.manualPage).not.toBeNull()
      expect(pageInRange(q.manualPage!, lesson!.pages), `${q.id} page ${q.manualPage} not in ${lesson!.pages}`).toBe(true)
      expect(q.options).toHaveLength(4)
      expect(new Set(q.options.map((o) => o.trim())).size).toBe(4)
      expect(q.correctIndices).toHaveLength(1)
      expect(q.correctIndices[0]).toBeGreaterThanOrEqual(0)
      expect(q.correctIndices[0]).toBeLessThan(4)
    }
  })

  it('keeps stored key positions balanced and longest-option rate controlled', () => {
    const keyCounts = [0, 0, 0, 0]
    let longestScore = 0
    for (const q of CONCEPT_BANK) {
      const ci = q.correctIndices[0]!
      keyCounts[ci] = (keyCounts[ci] ?? 0) + 1
      const lens = q.options.map((o) => o.trim().length)
      const maxLen = Math.max(...lens)
      const ties = lens.filter((l) => l === maxLen).length
      if (lens[ci] === maxLen) longestScore += 1 / ties
    }
    expect(keyCounts).toEqual([58, 60, 61, 60])
    expect(longestScore / CONCEPT_BANK.length).toBeLessThanOrEqual(0.42)
  })

  it('includes 21 image-essential SVGs (8 signs, 7 scenes, 6 diagrams) with safe static assets and separated filters', () => {
    const visuals = CONCEPT_BANK.filter((q) => q.image !== null)
    expect(visuals).toHaveLength(21)
    expect(new Set(visuals.map((q) => q.image)).size).toBe(21)

    const emptyProgress = {
      questions: {},
      bookmarks: {},
      history: [],
      streak: 0,
      bestStreak: 0,
      readPages: {},
      readLessons: {},
      passedChapters: {},
    }
    expect(filterPracticeQuestions(QUESTIONS, { topic: 'all', filter: 'signs' }, emptyProgress)).toHaveLength(8)
    expect(filterPracticeQuestions(QUESTIONS, { topic: 'all', filter: 'images' }, emptyProgress)).toHaveLength(21)

    for (const q of visuals) {
      expect(q.imageAlt).toBeTruthy()
      expect(['sign', 'scene', 'diagram']).toContain(q.visualKind)
      const svgPath = path.resolve(process.cwd(), 'public', q.image!.replace(/^\//, ''))
      expect(fs.existsSync(svgPath)).toBe(true)
      const svg = fs.readFileSync(svgPath, 'utf-8')
      expect(svg).not.toMatch(/<script|xlink:href|href=["']https?:/i)
    }

    const drillVisuals = lessonDrills.filter((d) => Boolean(d.image))
    expect(drillVisuals).toHaveLength(9)
    for (const d of drillVisuals) {
      expect(d.imageAlt).toBeTruthy()
    }
  })
})
