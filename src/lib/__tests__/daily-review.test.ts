import { expect, it } from 'vitest'
import { lessonDrills } from '@/data/lesson-drills'
import { localDay, parseDaily, startDaily, updateDaily } from '../daily-review'

const first = { 'ch1-l1': true }
const all = Object.fromEntries(lessonDrills.map((q) => [q.lessonId, true]))
const day = '2026-12-31'
const tomorrow = '2027-01-01'
const fixed = () => 0.4

it('uses local midnight, including month and year boundaries', () => {
  expect(localDay(new Date(2026, 11, 31, 23, 59, 59))).toBe(day)
  expect(localDay(new Date(2027, 0, 1, 0, 0, 0))).toBe(tomorrow)
})

it('ignores unread and unknown lessons and never pads a sparse set', () => {
  expect(startDaily(day, lessonDrills, { 'ch1-l1': false, missing: true })).toBeUndefined()
  const sparse = startDaily(day, lessonDrills, first)!
  expect(sparse.questions.map((q) => q.id).sort()).toEqual(
    lessonDrills
      .slice(0, 4)
      .map((q) => q.id)
      .sort()
  )
  expect(startDaily(day, lessonDrills, all, sparse)).toBe(sparse)
})

it('freezes all orders, answers and feedback across serialization and locks a finished set', () => {
  let run = startDaily(day, lessonDrills, all)!
  const original = run.questions.map((q) => [q.id, q.order])
  expect(run.questions).toHaveLength(5)
  expect(new Set(run.questions.map((q) => lessonDrills.find((x) => x.id === q.id)?.conceptId)).size).toBe(5)
  for (let i = 0; i < 5; i++) {
    expect(updateDaily(run, 'next')).toBe(run)
    run = updateDaily(run, 'b')
    expect(updateDaily(run, 'a')).toBe(run)
    expect(parseDaily(JSON.stringify(run), day, lessonDrills)).toEqual(run)
    expect(run.questions.map((q) => [q.id, q.order])).toEqual(original)
    run = updateDaily(run, 'next')
  }
  expect(run.index).toBe(4)
  expect(run.questions.every((q) => q.choice === 'b')).toBe(true)
  expect(startDaily(day, lessonDrills, all, run)).toBe(run)
  expect(updateDaily(run, 'a')).toBe(run)
})

it('rotates away from earlier IDs, prioritizing another variant of a missed concept', () => {
  const pool = lessonDrills.filter((q) => q.lessonId === 'ch2-l5' || q.lessonId === 'ch4-l2' || q.lessonId === 'ch4-l4')
  const prior = startDaily(day, pool, all, undefined, fixed)!
  const missed = pool.find((q) => q.id === prior.questions[0].id)!
  const answered = updateDaily(prior, missed.correctId === 'a' ? 'b' : 'a')
  const next = startDaily(tomorrow, pool, all, answered, fixed)!
  expect(next.questions.every((q) => !prior.questions.some((old) => old.id === q.id))).toBe(true)
  expect(pool.find((q) => q.id === next.questions[0].id)?.conceptId).toBe(missed.conceptId)
})

it('rejects invalid saved IDs, choices, partial order, skipped answers and wrong dates', () => {
  const run = startDaily(day, lessonDrills, first)!
  const firstQ = run.questions[0]
  for (const questions of [
    [],
    [firstQ, firstQ],
    [{ ...firstQ, id: 'missing' }],
    [{ ...firstQ, order: ['a', 'a', 'b'] }],
    [{ ...firstQ, choice: 'x' }],
  ]) {
    expect(parseDaily(JSON.stringify({ ...run, questions }), day, lessonDrills)).toBeUndefined()
  }
  expect(parseDaily(JSON.stringify({ ...run, index: 1 }), day, lessonDrills)).toBeUndefined()
  expect(parseDaily(JSON.stringify(run), tomorrow, lessonDrills)).toBeUndefined()
  expect(parseDaily('{', day, lessonDrills)).toBeUndefined()
})
