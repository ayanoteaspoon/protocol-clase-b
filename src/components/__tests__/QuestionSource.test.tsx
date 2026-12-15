import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { QuestionSource } from '../QuestionSource'
import { CONCEPT_BANK } from '@/data/concept-bank'

describe('compact question source footer', () => {
  it('keeps a long excerpt collapsed and the source action after the full-width reference', () => {
    const q = { ...CONCEPT_BANK[0]!, manualExcerpt: 'Extracto extenso. '.repeat(100), manualPage: 53 }
    const html = renderToStaticMarkup(<QuestionSource question={q} onOpenManual={() => {}} />)
    expect(html).toContain('<details')
    expect(html).not.toMatch(/<details[^>]*\bopen/)
    expect(html).toContain('Leer extracto de referencia')
    expect(html).toContain('27-02-2026')
    expect(html).not.toContain('2024')
    expect(html.indexOf('</details>')).toBeLessThan(html.indexOf('Ver pág. 53'))
    expect(html).not.toContain('flex-1')
  })
  it('retains the page action without any excerpt and never assumes an edition', () => {
    const q = { ...CONCEPT_BANK[0]!, manualExcerpt: null, edition: undefined }
    const html = renderToStaticMarkup(<QuestionSource question={q} onOpenManual={() => {}} />)
    expect(html).not.toContain('<details')
    expect(html).toContain('Ver pág. 6')
    expect(html).not.toMatch(/2024|2026/)
  })
  it('omits unavailable actions when the reference has no page', () => {
    const q = { ...CONCEPT_BANK[0]!, manualExcerpt: null, edition: undefined, manualPage: null }
    expect(renderToStaticMarkup(<QuestionSource question={q} onOpenManual={() => {}} />)).toBe('')
  })
})
