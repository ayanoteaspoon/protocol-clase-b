import { Fragment, useEffect, useMemo, useState } from 'react'
import rawManual from '@/data/manual.json'
import { Page } from '@/components/patterns/page'
import { SidebarTrigger } from '@/components/patterns/sidebar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Icon } from '@/components/ui/icon'
import { Input } from '@/components/ui/input'
import { QUESTION_COUNTS_BY_TOPIC } from '@/data/question-bank'
import { TOPICS } from '@/data/topics'
import type { ExamConfig, ManualChapter } from '@/types/exam'

const MANUAL_CHAPTERS = rawManual as ManualChapter[]

export interface ManualViewProps {
  chapter: number
  targetPage?: number | null
  onChapterChange: (chapter: number) => void
  onLaunchExam: (config: ExamConfig) => void
}

function renderInline(text: string, highlight?: string): React.ReactNode {
  // Parse **bold** and *italic*, plus optional search highlight
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-on-surface">
          {highlightText(tok.slice(2, -2), highlight)}
        </strong>
      )
    }
    if (tok.startsWith('*') && tok.endsWith('*')) {
      return (
        <em key={i} className="italic text-on-surface">
          {highlightText(tok.slice(1, -1), highlight)}
        </em>
      )
    }
    return <Fragment key={i}>{highlightText(tok, highlight)}</Fragment>
  })
}

function highlightText(text: string, query?: string): React.ReactNode {
  const q = query?.trim()
  if (!q || q.length < 2) return text
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'))
  if (parts.length === 1) return text
  return parts.map((p, i) =>
    p.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="rounded bg-primary/25 px-0.5 text-on-surface">
        {p}
      </mark>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    )
  )
}

function MarkdownBlocks({ content, highlight }: { content: string; highlight?: string }) {
  const rawBlocks = content.split(/\n{2,}/)
  const nodes: React.ReactNode[] = []
  let listItems: string[] = []
  let listOrdered = false

  const flushList = (keyBase: number) => {
    if (listItems.length === 0) return
    const items = listItems
    listItems = []
    const ListTag = listOrdered ? 'ol' : 'ul'
    nodes.push(
      <ListTag
        key={`list-${keyBase}`}
        className={
          listOrdered
            ? 'list-decimal space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-on-surface-variant'
            : 'list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-on-surface-variant'
        }
      >
        {items.map((item, idx) => (
          <li key={idx}>{renderInline(item, highlight)}</li>
        ))}
      </ListTag>
    )
  }

  rawBlocks.forEach((raw, idx) => {
    const block = raw.trim()
    if (!block) return

    if (block.startsWith('- ') || block.startsWith('* ')) {
      if (listItems.length > 0 && listOrdered) flushList(idx)
      listOrdered = false
      for (const line of block.split('\n')) {
        const clean = line.replace(/^[-*]\s+/, '').trim()
        if (clean) listItems.push(clean)
      }
      return
    }

    if (/^\d+\.\s+/.test(block)) {
      if (listItems.length > 0 && !listOrdered) flushList(idx)
      listOrdered = true
      for (const line of block.split('\n')) {
        const clean = line.replace(/^\d+\.\s+/, '').trim()
        if (clean) listItems.push(clean)
      }
      return
    }

    flushList(idx)

    if (block.startsWith('### ')) {
      nodes.push(
        <h4 key={idx} className="pt-1 text-[13.5px] font-semibold tracking-tight text-on-surface">
          {renderInline(block.slice(4), highlight)}
        </h4>
      )
    } else if (block.startsWith('## ')) {
      nodes.push(
        <h3 key={idx} className="pt-1.5 text-[15px] font-semibold tracking-tight text-on-surface">
          {renderInline(block.slice(3), highlight)}
        </h3>
      )
    } else if (block.startsWith('> ')) {
      nodes.push(
        <blockquote
          key={idx}
          className="rounded-r-xl border-l-2 border-primary bg-surface-container-high/80 px-3.5 py-2.5 text-[13px] leading-relaxed text-on-surface-variant"
        >
          {renderInline(block.replace(/^>\s?/gm, ''), highlight)}
        </blockquote>
      )
    } else {
      nodes.push(
        <p key={idx} className="text-[13.5px] leading-relaxed text-on-surface-variant">
          {renderInline(block, highlight)}
        </p>
      )
    }
  })

  flushList(rawBlocks.length)

  return <div className="space-y-3">{nodes}</div>
}

export function ManualView({ chapter, targetPage, onChapterChange, onLaunchExam }: ManualViewProps) {
  const [search, setSearch] = useState('')
  const current = MANUAL_CHAPTERS.find((c) => c.chapter === chapter) ?? MANUAL_CHAPTERS[0]!

  useEffect(() => {
    if (!targetPage) return
    setSearch('')
    const id = window.setTimeout(() => {
      const el = document.getElementById(`manual-page-${targetPage}`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
    return () => window.clearTimeout(id)
  }, [chapter, targetPage])

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (q.length < 2) return null
    const matches: Array<{ chapter: ManualChapter; page: number; heading: string; content: string }> = []
    for (const ch of MANUAL_CHAPTERS) {
      for (const sec of ch.sections) {
        if (sec.content.toLowerCase().includes(q) || sec.heading.toLowerCase().includes(q)) {
          matches.push({ chapter: ch, page: sec.page, heading: sec.heading, content: sec.content })
          if (matches.length >= 25) return matches
        }
      }
    }
    return matches
  }, [search])

  const topicQuestionCount = QUESTION_COUNTS_BY_TOPIC[current.topic]

  return (
    <>
      <Page.Header>
        <Page.Leading>
          <SidebarTrigger />
          <Page.Title>Manual CONASET 2024</Page.Title>
          <Badge variant="tonal">
            Cap. {current.chapter} · págs. {current.pages}
          </Badge>
        </Page.Leading>
        <Page.Actions>
          <Button
            variant="filled"
            size="sm"
            disabled={topicQuestionCount === 0}
            onClick={() =>
              onLaunchExam({
                mode: 'practice',
                topic: current.topic,
                filter: 'all',
                count: Math.min(15, topicQuestionCount),
                title: `Cap. ${current.chapter} · ${current.title}`,
              })
            }
          >
            <Icon name="bolt" size={16} />
            <span>
              Practicar Cap. {current.chapter} ({topicQuestionCount})
            </span>
          </Button>
        </Page.Actions>
      </Page.Header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Page.Body inset="p-6">
          <Page.Center className="max-w-5xl space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar en las 170 páginas del Libro para la Conducción en Chile (ej: alcoholemia, 50 km/h, rotonda)…"
                />
              </div>
              {search && (
                <Button variant="ghost" size="sm" onClick={() => setSearch('')}>
                  Limpiar
                </Button>
              )}
            </div>

            {!searchResults && (
              <div className="flex flex-wrap gap-1.5">
                {TOPICS.map((t) => (
                  <Button
                    key={t.chapter}
                    variant={t.chapter === current.chapter ? 'tonal' : 'surface'}
                    size="sm"
                    onClick={() => onChapterChange(t.chapter)}
                  >
                    <Icon name={t.icon} size={14} />
                    <span>
                      {t.chapter}. {t.shortTitle}
                    </span>
                  </Button>
                ))}
              </div>
            )}

            {searchResults ? (
              searchResults.length === 0 ? (
                <EmptyState
                  icon="search_off"
                  title="Sin coincidencias en el manual"
                  description={`No se encontró "${search}" en el Libro para la Conducción en Chile.`}
                />
              ) : (
                <div className="space-y-3">
                  <div className="text-xs font-medium uppercase tracking-wider text-on-surface-muted">
                    {searchResults.length} páginas encontradas
                  </div>
                  {searchResults.map((hit) => (
                    <Card key={`${hit.chapter.chapter}-${hit.page}`} variant="tonal">
                      <CardHeader className="pb-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="tonal">Cap. {hit.chapter.chapter}</Badge>
                            <Badge variant="surface">Pág. {hit.page}</Badge>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              onChapterChange(hit.chapter.chapter)
                              setSearch('')
                            }}
                          >
                            Ir al capítulo
                          </Button>
                        </div>
                        <CardTitle className="text-[14px]">{hit.heading}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <MarkdownBlocks
                          content={hit.content.slice(0, 800) + (hit.content.length > 800 ? '…' : '')}
                          highlight={search}
                        />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )
            ) : (
              <div className="space-y-4">
                <Card variant="elevated">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="tonal">CAPÍTULO {current.chapter}</Badge>
                      <Badge variant="surface">Páginas {current.pages}</Badge>
                      <Badge variant="surface">{current.wordCount.toLocaleString('es-CL')} palabras</Badge>
                    </div>
                    <CardTitle className="pt-1 text-xl">{current.title}</CardTitle>
                    <CardDescription>
                      Libro para la Conducción en Chile — Automovilistas Licencia Clase B (CONASET, julio 2024).
                    </CardDescription>
                  </CardHeader>
                </Card>

                {current.sections.map((sec) => (
                  <Card
                    key={sec.page}
                    id={`manual-page-${sec.page}`}
                    variant="tonal"
                    className={targetPage === sec.page ? 'ring-2 ring-primary-ink' : undefined}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-[14.5px]">{sec.heading}</CardTitle>
                        <Badge variant="surface">Pág. {sec.page}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <MarkdownBlocks content={sec.content} />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </Page.Center>
        </Page.Body>
      </div>
    </>
  )
}
