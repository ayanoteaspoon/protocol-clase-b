#!/usr/bin/env node
/**
 * Export static JSON bundles (src/data/questions.json & src/data/manual.json)
 * from data/clase-b.sqlite so the Vite app can deploy purely statically to GitHub Pages.
 */

import { DatabaseSync } from 'node:sqlite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DB_PATH = path.join(ROOT, 'data', 'clase-b.sqlite')
const OUT_QUESTIONS = path.join(ROOT, 'src', 'data', 'questions.json')
const OUT_MANUAL = path.join(ROOT, 'src', 'data', 'manual.json')

const db = new DatabaseSync(DB_PATH, { readOnly: true })

const questionRows = db.prepare('SELECT * FROM questions ORDER BY rowid').all()
const questions = questionRows.map((r) => ({
  id: r.id,
  source: r.source,
  topic: r.topic_slug,
  chapter: r.chapter_id,
  prompt: r.prompt,
  options: JSON.parse(r.options_json),
  correctIndices: JSON.parse(r.correct_indices_json),
  multiSelect: Boolean(r.multi_select),
  doublePoints: Boolean(r.double_points),
  image: r.image_path,
  explanation: r.explanation,
  optionExplanations: r.option_explanations_json ? JSON.parse(r.option_explanations_json) : null,
  manualPage: r.manual_page,
  manualExcerpt: r.manual_excerpt,
}))

const chapters = db.prepare('SELECT * FROM chapters ORDER BY id').all()
const manual = chapters.map((ch) => {
  const sections = db
    .prepare('SELECT page_number AS page, heading, content FROM manual_sections WHERE chapter_id = ? ORDER BY page_number')
    .all(ch.id)
  return {
    chapter: ch.id,
    topic: ch.topic_slug,
    slug: ch.file_slug,
    title: ch.title,
    pages: ch.pages,
    wordCount: ch.word_count,
    sections,
  }
})

fs.writeFileSync(OUT_QUESTIONS, JSON.stringify(questions, null, 2), 'utf-8')
fs.writeFileSync(OUT_MANUAL, JSON.stringify(manual), 'utf-8')

console.log(`Exported ${questions.length} questions -> src/data/questions.json`)
console.log(`Exported ${manual.length} chapters (${manual.reduce((s, c) => s + c.sections.length, 0)} pages) -> src/data/manual.json`)
