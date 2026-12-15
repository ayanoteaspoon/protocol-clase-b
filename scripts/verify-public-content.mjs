import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const source = fs.readFileSync(path.join(root, 'src/data/concept-bank.ts'), 'utf8')
const start = source.indexOf('[\n  {')
const end = source.indexOf('\n]\n', start) + 2
const items = JSON.parse(source.slice(start, end))
function assert(condition, message) { if (!condition) throw new Error(message) }
assert(items.length === 239, 'Expected 239 released original questions')
assert(new Set(items.map(q => q.id)).size === items.length, 'Duplicate item IDs')
assert(new Set(items.map(q => q.conceptId)).size === 60, 'Expected all 60 concepts covered')
assert(items.filter(q => q.doublePoints).length >= 3, 'Expected at least 3 verified double-point questions')
for (const q of items) {
  assert(q.reviewStatus === 'reviewed-original', `${q.id} still awaits review`)
  assert(q.options.length === 4 && new Set(q.options.map(o => o.trim())).size === 4, `${q.id} broken options`)
  assert(q.options.every(o => o.trim() && !/^[a-d]\)$/i.test(o.trim())), `${q.id} empty or extracted option`)
  assert(q.correctIndices.length === 1 && q.correctIndices.every(i => Number.isInteger(i) && i >= 0 && i < 4), `${q.id} broken key`)
  assert(Number.isInteger(q.manualPage) && q.manualPage >= 1, `${q.id} missing manualPage`)
  assert(typeof q.explanation === 'string' && q.explanation.trim().length > 0, `${q.id} missing explanation`)
  assert(q.edition.includes('2026'), `${q.id} missing source edition`)
  if (q.image) assert(q.image.startsWith('/visuals/') && fs.existsSync(path.join(root, 'public', q.image)), `${q.id} missing original visual`)
}
for (const file of ['data/clase-b.sqlite', 'src/data/questions.json', 'public/question-images', 'scripts/generated']) {
  assert(!fs.existsSync(path.join(root, file)), `Legacy content present: ${file}`)
}
const drills = fs.readFileSync(path.join(root, 'src/data/lesson-drills.ts'), 'utf8')
assert([...drills.matchAll(/^\s+id: '/gm)].length === 124, 'Expected 124 original lesson drill items')
assert(items.filter(q => q.image).length === 21, 'Expected 21 question visuals')
// An edit to a source, its final-only wording, key, weight or visual requires a new review.
const approvals = JSON.parse(fs.readFileSync(path.join(root, 'src/data/final-approvals.json'), 'utf8'))
assert(approvals.length === 35 && new Set(approvals.map(a => a.id)).size === 35, 'Expected 35 individual approvals')
const form = approvals.map(({ sha256, ...approval }) => {
  const item = items.find(q => q.id === approval.id)
  const id = approval.id
  assert(item && approval.decision === 'aprobada', 'Missing final approval: ' + id)
  assert(approval.key === 'ABCD'[item.correctIndices[0]], 'Changed final key: ' + id)
  assert(approval.points === (item.doublePoints ? 2 : 1), 'Changed final weight: ' + id)
  assert(approval.original === (item.image ? path.basename(item.image, '.svg') : 'texto'), 'Check rights: ' + id)
  const hash = createHash('sha256').update(JSON.stringify([item, approval]))
  if (item.image) hash.update(fs.readFileSync(path.join(root, 'public', item.image)))
  assert(hash.digest('hex') === sha256, 'Re-review changed final item: ' + id)
  return item
})
assert(new Set(form.map(q => q.conceptId)).size === 35, 'Repeated final concept')
assert(new Set(form.map(q => q.chapter)).size === 9, 'Missing final chapter')
assert(form.filter(q => q.doublePoints).length === 3, 'Expected exactly three final doubles')
const manifest = {
  release: '2026-12-15-reviewed-final',
  bankQuestions: items.length,
  lessonDrills: 124,
  lessons: JSON.parse(fs.readFileSync(path.join(root, 'src/data/lessons.json'), 'utf8')).reduce((n, c) => n + c.lessons.length, 0),
  questionVisuals: 21,
  dashboardVisuals: 1,
  questionSourceEdition: 'CONASET febrero 2026',
  readerEdition: 'CONASET julio 2024',
  finalExamReady: true,
}
fs.writeFileSync(path.join(root, 'public/content-manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(JSON.stringify(manifest))
