import { useMemo } from 'react'
import { Page } from '@/components/patterns/page'
import { SidebarTrigger } from '@/components/patterns/sidebar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Icon } from '@/components/ui/icon'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { DOUBLE_POINT_COUNT, IMAGE_QUESTION_COUNT, QUESTION_COUNTS_BY_TOPIC, QUESTIONS } from '@/data/question-bank'
import { TOPICS } from '@/data/topics'
import { OFFICIAL_EXAM_QUESTIONS, OFFICIAL_MAX_SCORE, OFFICIAL_PASS_SCORE } from '@/lib/exam-engine'
import type { ExamConfig, TopicSlug, UserProgress } from '@/types/exam'

export interface DashboardViewProps {
  progress: UserProgress
  hasActiveExam: boolean
  onLaunchExam: (config: ExamConfig) => void
  onResumeExam: () => void
  onOpenBank: (topic?: TopicSlug | 'all') => void
  onOpenManual: (chapter?: number) => void
  onOpenCommand: () => void
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}m ${String(s).padStart(2, '0')}s`
}

export function DashboardView({
  progress,
  hasActiveExam,
  onLaunchExam,
  onResumeExam,
  onOpenBank,
  onOpenManual,
  onOpenCommand,
}: DashboardViewProps) {
  const stats = useMemo(() => {
    const entries = Object.values(progress.questions)
    const attempted = entries.length
    const mastered = entries.filter((e) => e.lastCorrect).length
    const missed = entries.filter((e) => !e.lastCorrect).length
    const totalAttempts = entries.reduce((sum, e) => sum + e.attempts, 0)
    const totalCorrect = entries.reduce((sum, e) => sum + e.correct, 0)
    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0

    const officialRuns = progress.history.filter((h) => h.mode === 'official')
    const passedRuns = officialRuns.filter((h) => h.passed).length
    const passRate = officialRuns.length > 0 ? Math.round((passedRuns / officialRuns.length) * 100) : null

    const byTopic = TOPICS.map((t) => {
      const topicQs = QUESTIONS.filter((q) => q.topic === t.slug)
      const topicMastered = topicQs.filter((q) => progress.questions[q.id]?.lastCorrect).length
      const topicAttempted = topicQs.filter((q) => progress.questions[q.id] !== undefined).length
      const pct = topicQs.length > 0 ? Math.round((topicMastered / topicQs.length) * 100) : 0
      return {
        ...t,
        total: topicQs.length,
        mastered: topicMastered,
        attempted: topicAttempted,
        pct,
      }
    })

    const bookmarkedCount = Object.keys(progress.bookmarks).length

    return {
      attempted,
      mastered,
      missed,
      accuracy,
      officialRuns: officialRuns.length,
      passedRuns,
      passRate,
      byTopic,
      bookmarkedCount,
    }
  }, [progress])

  return (
    <>
      <Page.Header>
        <Page.Leading>
          <SidebarTrigger />
          <Page.Title>Command Deck</Page.Title>
          <Badge variant="tonal">CLASE B · CONASET 2024</Badge>
        </Page.Leading>
        <Page.Actions>
          <Button variant="ghost" size="sm" onClick={onOpenCommand} className="hidden sm:inline-flex">
            <Icon name="search" size={16} />
            <span>Buscar</span>
            <kbd className="ml-1 rounded bg-surface-container-highest px-1.5 py-0.5 font-mono text-[10px] text-on-surface-muted">
              Ctrl K
            </kbd>
          </Button>
          {hasActiveExam ? (
            <Button variant="filled" size="sm" onClick={onResumeExam}>
              <Icon name="play_arrow" size={16} />
              <span>Reanudar Examen</span>
            </Button>
          ) : (
            <Button
              variant="filled"
              size="sm"
              onClick={() =>
                onLaunchExam({
                  mode: 'official',
                  topic: 'all',
                  filter: 'all',
                  count: OFFICIAL_EXAM_QUESTIONS,
                  title: 'Simulacro Oficial CONASET Clase B',
                })
              }
            >
              <Icon name="play_arrow" size={16} />
              <span>Simulacro 35P</span>
            </Button>
          )}
        </Page.Actions>
      </Page.Header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Page.Body inset="p-6">
          <Page.Center className="max-w-6xl space-y-6">
            {/* Hero Mission Card */}
            <Page.Stagger className="space-y-6">
              <Card variant="elevated" className="overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="tonal">PROTOCOL // CLASE-B</Badge>
                        <Badge variant="surface">{QUESTIONS.length} preguntas · 100% gratis</Badge>
                        <Badge variant="surface">Manual 2024 indexado</Badge>
                      </div>
                      <h1 className="type-display pt-1 text-2xl tracking-tight text-on-surface sm:text-3xl">
                        Entrenador Teórico Licencia Clase B
                      </h1>
                      <p className="max-w-2xl text-[13.5px] leading-relaxed text-on-surface-variant">
                        Examen real CONASET: {OFFICIAL_EXAM_QUESTIONS} preguntas (3 de doble puntaje),{' '}
                        {OFFICIAL_MAX_SCORE} puntos totales, apruebas con {OFFICIAL_PASS_SCORE} pts en 45 minutos.
                        Cada pregunta está vinculada al <em>Libro para la Conducción en Chile (2024)</em>.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        variant="filled"
                        size="lg"
                        onClick={() =>
                          onLaunchExam({
                            mode: 'official',
                            topic: 'all',
                            filter: 'all',
                            count: OFFICIAL_EXAM_QUESTIONS,
                            title: 'Simulacro Oficial CONASET Clase B',
                          })
                        }
                      >
                        <Icon name="assignment_turned_in" size={18} />
                        <span>Iniciar Simulacro Oficial</span>
                      </Button>
                      <Button variant="tonal" size="lg" onClick={() => onOpenBank('all')}>
                        <Icon name="library_books" size={18} />
                        <span>Explorar Banco ({QUESTIONS.length})</span>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-2xl bg-surface-container p-3.5">
                      <div className="text-[11px] font-medium uppercase tracking-wider text-on-surface-muted">
                        Dominadas
                      </div>
                      <div className="mt-1 flex items-baseline gap-1.5 font-mono text-2xl font-semibold text-on-surface">
                        {stats.mastered}
                        <span className="text-xs font-normal text-on-surface-muted">/ {QUESTIONS.length}</span>
                      </div>
                      <Progress
                        value={Math.round((stats.mastered / QUESTIONS.length) * 100)}
                        className="mt-2.5"
                      />
                    </div>

                    <div className="rounded-2xl bg-surface-container p-3.5">
                      <div className="text-[11px] font-medium uppercase tracking-wider text-on-surface-muted">
                        Precisión Global
                      </div>
                      <div className="mt-1 flex items-baseline gap-1.5 font-mono text-2xl font-semibold text-on-surface">
                        {stats.attempted > 0 ? `${stats.accuracy}%` : '—'}
                      </div>
                      <div className="mt-1.5 text-[11.5px] text-on-surface-variant">
                        {stats.attempted} vistas · {stats.missed} por reforzar
                      </div>
                    </div>

                    <div className="rounded-2xl bg-surface-container p-3.5">
                      <div className="text-[11px] font-medium uppercase tracking-wider text-on-surface-muted">
                        Simulacros Aprobados
                      </div>
                      <div className="mt-1 flex items-baseline gap-1.5 font-mono text-2xl font-semibold text-on-surface">
                        {stats.passRate !== null ? `${stats.passRate}%` : '—'}
                      </div>
                      <div className="mt-1.5 text-[11.5px] text-on-surface-variant">
                        {stats.passedRuns} / {stats.officialRuns} simulacros ≥ {OFFICIAL_PASS_SCORE} pts
                      </div>
                    </div>

                    <div className="rounded-2xl bg-surface-container p-3.5">
                      <div className="text-[11px] font-medium uppercase tracking-wider text-on-surface-muted">
                        Racha Actual
                      </div>
                      <div className="mt-1 flex items-baseline gap-1.5 font-mono text-2xl font-semibold text-on-surface">
                        {progress.streak}
                        <span className="text-xs font-normal text-on-surface-muted">
                          máx {progress.bestStreak}
                        </span>
                      </div>
                      <div className="mt-1.5 text-[11.5px] text-on-surface-variant">
                        {stats.bookmarkedCount} marcadas para repaso
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Drills */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card variant="tonal" className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="warning">×2 PUNTOS</Badge>
                      <span className="font-mono text-xs text-on-surface-muted">{DOUBLE_POINT_COUNT} preg.</span>
                    </div>
                    <CardTitle className="pt-1">Doble Puntaje</CardTitle>
                    <CardDescription>
                      Alcohol, velocidad, cinturón y sillas infantiles. Fallar estas cuesta el examen.
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button
                      variant="surface"
                      size="sm"
                      className="w-full"
                      onClick={() =>
                        onLaunchExam({
                          mode: 'practice',
                          topic: 'all',
                          filter: 'double-points',
                          count: 20,
                          title: 'Drill Doble Puntaje (×2)',
                        })
                      }
                    >
                      <Icon name="bolt" size={16} />
                      <span>Practicar 20</span>
                    </Button>
                  </CardFooter>
                </Card>

                <Card variant="tonal" className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="tonal">VISUAL</Badge>
                      <span className="font-mono text-xs text-on-surface-muted">{IMAGE_QUESTION_COUNT} preg.</span>
                    </div>
                    <CardTitle className="pt-1">Señales e Imágenes</CardTitle>
                    <CardDescription>
                      Señalética reglamentaria, advertencia de peligro, demarcaciones y escenarios reales.
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button
                      variant="surface"
                      size="sm"
                      className="w-full"
                      onClick={() =>
                        onLaunchExam({
                          mode: 'practice',
                          topic: 'all',
                          filter: 'images',
                          count: 20,
                          title: 'Drill Señales e Imágenes',
                        })
                      }
                    >
                      <Icon name="traffic" size={16} />
                      <span>Practicar 20</span>
                    </Button>
                  </CardFooter>
                </Card>

                <Card variant="tonal" className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant={stats.missed > 0 ? 'danger' : 'success'}>
                        {stats.missed > 0 ? 'PRIORIDAD' : 'AL DÍA'}
                      </Badge>
                      <span className="font-mono text-xs text-on-surface-muted">{stats.missed} preg.</span>
                    </div>
                    <CardTitle className="pt-1">Repaso de Falladas</CardTitle>
                    <CardDescription>
                      Ataca exclusivamente las preguntas en las que te equivocaste hasta dominarlas.
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button
                      variant="surface"
                      size="sm"
                      className="w-full"
                      disabled={stats.missed === 0}
                      onClick={() =>
                        onLaunchExam({
                          mode: 'practice',
                          topic: 'all',
                          filter: 'missed',
                          count: Math.min(25, stats.missed),
                          title: 'Repaso de Preguntas Falladas',
                        })
                      }
                    >
                      <Icon name="replay" size={16} />
                      <span>{stats.missed > 0 ? `Repasar (${stats.missed})` : 'Sin falladas'}</span>
                    </Button>
                  </CardFooter>
                </Card>

                <Card variant="tonal" className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="surface">OFICIAL 2024</Badge>
                      <span className="font-mono text-xs text-on-surface-muted">9 caps.</span>
                    </div>
                    <CardTitle className="pt-1">Manual CONASET</CardTitle>
                    <CardDescription>
                      Libro completo para la conducción en Chile (170 págs.) con buscador instantáneo.
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button variant="surface" size="sm" className="w-full" onClick={() => onOpenManual(1)}>
                      <Icon name="menu_book" size={16} />
                      <span>Abrir Manual</span>
                    </Button>
                  </CardFooter>
                </Card>
              </div>

              {/* Chapter Mastery + Recent History */}
              <div className="grid gap-6 lg:grid-cols-3">
                <Card variant="tonal" className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <CardTitle>Dominio por Capítulo CONASET</CardTitle>
                        <CardDescription>
                          Haz clic en cualquier capítulo para lanzar un drill enfocado de 15 preguntas.
                        </CardDescription>
                      </div>
                      <Badge variant="surface">9 capítulos</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {stats.byTopic.map((topic) => (
                      <div
                        key={topic.slug}
                        className="flex flex-col gap-2 rounded-2xl bg-surface-container-high/60 p-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <Icon name={topic.icon} size={17} className="shrink-0 text-primary-ink" />
                              <span className="truncate text-[13.5px] font-medium text-on-surface">
                                Cap. {topic.chapter}: {topic.title}
                              </span>
                            </div>
                            <span className="shrink-0 font-mono text-xs text-on-surface-variant">
                              {topic.mastered}/{topic.total} ({topic.pct}%)
                            </span>
                          </div>
                          <Progress value={topic.pct} />
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5 sm:pl-3">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onOpenManual(topic.chapter)}
                            title="Leer capítulo en el manual"
                          >
                            <Icon name="menu_book" size={15} />
                          </Button>
                          <Button
                            variant="surface"
                            size="sm"
                            disabled={QUESTION_COUNTS_BY_TOPIC[topic.slug] === 0}
                            onClick={() =>
                              onLaunchExam({
                                mode: 'practice',
                                topic: topic.slug,
                                filter: 'all',
                                count: Math.min(15, topic.total),
                                title: `Cap. ${topic.chapter} · ${topic.shortTitle}`,
                              })
                            }
                          >
                            <span>Practicar</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card variant="tonal" className="flex flex-col">
                  <CardHeader>
                    <CardTitle>Historial de Simulacros</CardTitle>
                    <CardDescription>Tus últimos resultados guardados localmente.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    {progress.history.length === 0 ? (
                      <EmptyState
                        size="sm"
                        icon="history"
                        title="Sin simulacros aún"
                        description="Completa tu primer examen de 35 preguntas para medir tu nivel real."
                        action={
                          <Button
                            variant="tonal"
                            size="sm"
                            onClick={() =>
                              onLaunchExam({
                                mode: 'official',
                                topic: 'all',
                                filter: 'all',
                                count: OFFICIAL_EXAM_QUESTIONS,
                                title: 'Simulacro Oficial CONASET Clase B',
                              })
                            }
                          >
                            Empezar ahora
                          </Button>
                        }
                      />
                    ) : (
                      <div className="space-y-2.5">
                        {progress.history.slice(0, 8).map((run, idx) => (
                          <div key={run.id}>
                            {idx > 0 && <Separator className="my-2.5" />}
                            <div className="flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <div className="truncate text-[13px] font-medium text-on-surface">
                                  {run.title}
                                </div>
                                <div className="text-[11.5px] text-on-surface-muted">
                                  {formatDuration(run.durationSec)} ·{' '}
                                  {new Date(run.finishedAt).toLocaleDateString('es-CL', {
                                    day: '2-digit',
                                    month: 'short',
                                  })}
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-2">
                                <span className="font-mono text-xs font-semibold text-on-surface">
                                  {run.score}/{run.maxScore}
                                </span>
                                <Badge variant={run.passed ? 'success' : 'danger'}>
                                  {run.passed ? 'APROB' : 'REPROB'}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </Page.Stagger>
          </Page.Center>
        </Page.Body>
      </div>
    </>
  )
}
