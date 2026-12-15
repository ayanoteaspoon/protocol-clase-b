import { describe, expect, it } from 'vitest'
import chapters from '@/data/lessons.json'
import { drillSource, lessonDrills } from '@/data/lesson-drills'
import { pageInRange } from '../learning-path'
import { drawDrill, gradeChoice } from '../lesson-drill'

// Curriculum boundary: a valid concept from another reading is still out of scope.
const concepts: Record<string, string> = {
  'ch1-l1': 'prevenibles costos',
  'ch1-l2': 'interpretar-datos sistema-seguro',
  'ch2-l1': 'testigos sistemas transmision',
  'ch2-l2': 'frenos neumaticos',
  'ch2-l3': 'luces espejos preparacion',
  'ch2-l4': 'distancia-detencion fisica-curva',
  'ch2-l5': 'protecciones',
  'ch3-l1': 'factores-riesgo normas-valores',
  'ch3-l2': 'confianza cooperacion normas-valores',
  'ch4-l1': 'vision atencion emociones',
  'ch4-l2': 'alcohol',
  'ch4-l3': 'drogas salud-medicamentos',
  'ch4-l4': 'fatiga',
  'ch5-l1': 'peatones edad',
  'ch5-l2': 'senal-brazo ciclistas',
  'ch5-l3': 'edad retencion-infantil',
  'ch6-l1': 'senales-verticales autoridad semaforo',
  'ch6-l2': 'demarcaciones',
  'ch6-l3': 'prioridad eleccion-pista comunicacion',
  'ch6-l4': 'velocidad',
  'ch6-l5': 'viraje adelantamiento ferrocarril detencion',
  'ch7-l1': 'noche',
  'ch7-l2': 'lluvia nieve-hielo niebla',
  'ch7-l3': 'autopista tunel',
  'ch7-l4': 'carga remolque',
  'ch8-l1': 'preparacion suavidad marchas',
  'ch8-l2': 'preparacion mantenimiento',
  'ch9-l1': 'siniestro',
  'ch9-l2': 'documentos licencia',
  'ch9-l3': 'atencion infracciones',
  'ch9-l4': 'medioambiente electromovilidad falla-vehiculo',
}

const lessons = chapters.flatMap((chapter) => chapter.lessons)
const low = () => 0
const high = () => 0.999

it('covers every reading and has no duplicate or orphaned items', () => {
  const ids = lessons.map((l) => l.id)
  expect(new Set(lessonDrills.map((q) => q.lessonId))).toEqual(new Set(ids))
  expect(new Set(lessonDrills.map((q) => q.id)).size).toBe(lessonDrills.length)
  expect(new Set(lessonDrills.map((q) => q.prompt)).size).toBe(lessonDrills.length)
  expect(drillSource.edition).toContain('febrero de 2026')
  expect(drillSource.url).toMatch(/conaset\.cl\/.*27-02-2026.pdf$/)
})

describe.each(lessons)('$id', (lesson) => {
  const items = lessonDrills.filter((q) => q.lessonId === lesson.id)
  it('has four grounded variants with valid lesson headings, pages, concepts and keys', () => {
    expect(items).toHaveLength(4)
    const headings = lesson.markdown
      .split(/\n{2,}/)
      .filter((block) => /^###? /.test(block))
      .map((block) => block.replace(/^###? /, '').trim())
    const allowed = concepts[lesson.id].split(' ').map((name) => `C0${lesson.id[2]}-${name}`)
    expect(new Set(items.map((q) => q.conceptId))).toEqual(new Set(allowed))
    for (const q of items) {
      expect(q.id.startsWith(lesson.id + '-')).toBe(true)
      expect(pageInRange(q.page, lesson.pages)).toBe(true)
      expect(headings.filter((h) => h === q.section)).toHaveLength(1)
      expect(q.why.trim()).toBeTruthy()
      expect(Object.keys(q.options).sort()).toEqual(['a', 'b', 'c'])
      expect(new Set(Object.values(q.options).map((s) => s.trim())).size).toBe(3)
      expect(q.options[q.correctId]).toBeTruthy()
    }
  })

  it('draws diverse local questions, then two fresh ones even with constant randomness', () => {
    const first = drawDrill(lessonDrills, lesson.id, [], low, low)
    const ids = first.map((q) => q.item.id)
    const next = drawDrill(lessonDrills, lesson.id, ids, low, low)
    expect(new Set(first.map((q) => q.item.conceptId)).size).toBe(Math.min(2, concepts[lesson.id].split(' ').length))
    expect([...first, ...next].map((q) => q.item.id).sort()).toEqual(items.map((q) => q.id).sort())
    expect(first).toHaveLength(2)
    expect(next).toHaveLength(2)
  })
})

it('grades by stable option IDs across independent permutations and leaves the draw untouched', () => {
  for (const item of lessonDrills) {
    const pool = lessonDrills
      .filter((q) => q.lessonId === item.lessonId && q.id !== item.id)
      .slice(0, 1)
      .concat(item)
    const positions = new Set<number>()
    for (const rng of [low, () => 0.5, high, () => 0.34]) {
      const draw = drawDrill(pool, item.lessonId, [], high, rng)
      const before = JSON.stringify(draw)
      const q = draw[1]
      expect(q.item).toBe(item)
      expect([...q.order].sort()).toEqual(['a', 'b', 'c'])
      positions.add(q.order.indexOf(item.correctId))
      for (const id of q.order) {
        const feedback = gradeChoice(item, id)
        expect(feedback.correct).toBe(id === item.correctId)
        expect(feedback.answer).toBe(item.options[item.correctId])
        expect(feedback.why).toBe(item.why)
      }
      expect(JSON.stringify(draw)).toBe(before)
    }
    expect(positions.size).toBeGreaterThan(1)
  }
})

it('minimizes overlap in a three-item pool without retry loops', () => {
  const pool = lessonDrills.slice(0, 3)
  const previous = pool.slice(0, 2).map((q) => q.id)
  const draw = drawDrill(pool, pool[0].lessonId, previous, high, high)
  expect(draw.map((q) => q.item.id)).toContain(pool[2].id)
  expect(drawDrill(pool, 'missing')).toEqual([])
})
