import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import chapters from '@/data/lessons.json'
import { diagrams } from '@/components/ReadingDiagram'

it.each(diagrams)('anchors the original diagram in $lesson exactly once', ({ lesson, heading, Figure }) => {
  const unit = chapters.flatMap((chapter) => chapter.lessons).find((item) => item.id === lesson)
  expect(unit?.markdown.split(heading)).toHaveLength(2)
  const html = renderToStaticMarkup(createElement(Figure))
  expect(html).toContain('<figure aria-label=')
  expect(html).toContain('<svg')
  expect(html).toContain('27-02-2026.pdf#page=')
  expect(html).not.toMatch(/<script|<image|<foreignObject/i)
})
