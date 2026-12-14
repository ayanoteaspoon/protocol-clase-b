import { useMemo, useState } from 'react'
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
  onChapterChange: (chapter: number) => void
  onLaunchExam: (config: ExamConfig) => void
}

export function ManualView({ chapter, onChapterChange, onLaunchExam }: ManualViewProps) {
  const [search, setSearch] = useState('')
  const current = MANUAL_CHAPTERS.find((c) => c.chapter === chapter) ?? MANUAL_CHAPTERS[0]!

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
          <Badge variant="tonal">Cap. {current.chapter} · págs. {current.pages}</Badge>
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
            <span>Practicar Cap. {current.chapter} ({topicQuestionCount})</span>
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

            {/* Chapter pills */}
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
                      <CardContent className="whitespace-pre-line text-[13px] leading-relaxed text-on-surface-variant">
                        {hit.content.slice(0, 650)}
                        {hit.content.length > 650 ? '…' : ''}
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
                  <Card key={sec.page} variant="tonal">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-[14px]">{sec.heading}</CardTitle>
                        <Badge variant="surface">Pág. {sec.page}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="whitespace-pre-line text-[13.5px] leading-relaxed text-on-surface-variant">
                      {sec.content}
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
