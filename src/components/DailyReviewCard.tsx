import { useEffect, useRef, useState } from 'react'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@teaspoonlabs/protocol-apds'
import { lessonDrills, drillSource } from '@/data/lesson-drills'
import {
  dailyPrefix,
  eligibleItems,
  localDay,
  parseDaily,
  startDaily,
  updateDaily,
  type DailyReview,
} from '@/lib/daily-review'
import { gradeChoice } from '@/lib/lesson-drill'
import { DrillChoices } from './DrillChoices'

const byId = new Map(lessonDrills.map((item) => [item.id, item]))

function snapshot() {
  const day = localDay(new Date())
  try {
    const raw = localStorage.getItem(dailyPrefix + day)
    return { day, raw, review: raw === null ? undefined : parseDaily(raw, day, lessonDrills) }
  } catch {
    return { day, raw: undefined, review: undefined }
  }
}

function previousReview(day: string) {
  const key = Object.keys(localStorage)
    .filter((key) => key.startsWith(dailyPrefix) && key < dailyPrefix + day)
    .sort()
    .pop()
  if (key) return parseDaily(localStorage.getItem(key) ?? '', key.slice(dailyPrefix.length), lessonDrills)
}

export function DailyReviewCard({ readLessons }: { readLessons: Record<string, boolean> }) {
  const [saved, setSaved] = useState(snapshot)
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)
  const { day, review, raw } = saved
  const count = Math.min(5, eligibleItems(lessonDrills, readLessons).length)
  const unavailable = raw !== null && (!review || review.questions.some((q) => !readLessons[byId.get(q.id)!.lessonId]))
  const [resultIndex, setResultIndex] = useState<number>()
  const done = review?.questions.every((q) => q.choice)
  const index = done && resultIndex !== undefined ? resultIndex : review?.index ?? 0
  const current = review?.questions[index]
  const item = current && byId.get(current.id)!
  const feedback = current?.choice && item && gradeChoice(item, current.choice)
  const score = review?.questions.filter((q) => q.choice === byId.get(q.id)!.correctId).length
  const focus = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    let timer: number
    function refresh() {
      const next = snapshot()
      setSaved(next)
      if (next.day !== day) {
        setOpen(false)
        setResultIndex(undefined)
      }
      const now = new Date()
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      window.clearTimeout(timer)
      timer = window.setTimeout(refresh, midnight.getTime() - now.getTime() + 50)
    }
    refresh()
    const events = { focus: refresh, storage: refresh }
    for (const [name, handler] of Object.entries(events)) window.addEventListener(name, handler)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      for (const [name, handler] of Object.entries(events)) window.removeEventListener(name, handler)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [day, readLessons])

  useEffect(() => {
    if (open) focus.current?.focus()
  }, [open, index, current?.choice])

  function commit(change: () => DailyReview | undefined) {
    // A suspended tab can wake after midnight or after another tab answered.
    const latest = snapshot()
    if (latest.day !== day || latest.raw !== raw) {
      setSaved(latest)
      setOpen(false)
      return
    }
    try {
      const next = change()
      if (!next) return
      if (next !== review) {
        const json = JSON.stringify(next)
        localStorage.setItem(dailyPrefix + day, json)
        setSaved({ day, raw: json, review: next })
      }
      setFailed(false)
      setResultIndex(undefined)
      setOpen(true)
    } catch {
      setFailed(true)
    }
  }

  const summary = unavailable
    ? 'No se pudo recuperar el repaso de hoy.'
    : done
      ? `Completado · ${score} de ${review?.questions.length} aciertos`
      : review
        ? `Pregunta ${review.index + 1} de ${review.questions.length}`
        : count
          ? `${count} preguntas de lecciones leídas · Un intento`
          : 'Termina una lección para activar tu primer repaso.'
  const failure = failed && (
    <p role="alert" className="text-sm text-on-surface">
      No se pudo guardar el repaso. Revisa el almacenamiento de este navegador.
    </p>
  )

  return (
    <section aria-label="Repaso del día" className="mx-auto w-full max-w-5xl shrink-0 px-4 py-1">
      <div className="flex items-center justify-between gap-2 rounded-xl bg-surface-container px-3 py-2">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">Repaso del día</h2>
          <p className="text-xs text-on-surface-variant">{summary}</p>
        </div>
        {count > 0 && !unavailable && (
          <Button
            variant="tonal"
            size="sm"
            className="min-h-[44px] shrink-0"
            onClick={() => commit(() => review ?? startDaily(day, lessonDrills, readLessons, previousReview(day)))}
          >
            {done ? 'Ver resultado' : review ? 'Continuar' : 'Comenzar'}
          </Button>
        )}
      </div>
      {!open && failure}
      {review && current && item && !unavailable && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-h-[90dvh] w-[min(92vw,520px)] gap-3 overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Repaso del día</DialogTitle>
              <DialogDescription>
                {summary} · {day.split('-').reverse().join('/')}
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-1" aria-label="Resultados por pregunta">
              {review.questions.map((q, i) => {
                const correct = q.choice === byId.get(q.id)!.correctId
                const label = !q.choice ? 'pendiente' : correct ? 'correcta' : 'incorrecta'
                return (
                  <button
                    type="button"
                    key={q.id}
                    disabled={!done}
                    aria-current={i === index ? 'step' : undefined}
                    aria-label={`Pregunta ${i + 1}, ${label}`}
                    onClick={() => setResultIndex(i)}
                    className={`grid size-[44px] place-items-center rounded-lg text-sm font-semibold enabled:cursor-pointer aria-current:ring-2 aria-current:ring-inset aria-current:ring-on-surface ${!q.choice ? 'bg-surface-container-highest' : correct ? 'bg-path-done/15 text-path-done' : 'bg-danger-container text-on-danger-container'}`}
                  >
                    {!q.choice ? i + 1 : correct ? '✓' : '×'}
                  </button>
                )
              })}
            </div>
            <p tabIndex={-1} ref={feedback ? undefined : focus} className="text-base font-semibold">
              {item.prompt}
            </p>
            {item.image && (
              <div className="flex justify-center rounded-xl bg-white p-2 border border-outline-variant">
                <img
                  src={`${import.meta.env.BASE_URL}${item.image.replace(/^\//, '')}`}
                  alt={item.imageAlt ?? 'Imagen de apoyo de la pregunta'}
                  className="max-h-44 object-contain"
                />
              </div>
            )}
            <DrillChoices
              current={{ item, order: current.order }}
              choice={current.choice}
              onChoose={(id) => commit(() => updateDaily(review, id))}
            />
            {feedback && (
              <>
                <div className="space-y-1 text-sm">
                  <p tabIndex={-1} ref={focus} className="font-semibold">
                    {feedback.correct ? '¡Correcto!' : `Respuesta correcta: ${feedback.answer}`}
                  </p>
                  <p>{feedback.why}</p>
                  <p className="text-xs text-on-surface-variant">
                    {drillSource.edition} · pág. {item.page} · {item.section}
                  </p>
                </div>
                {done ? (
                  <p className="text-sm">Elige una casilla para revisar tu respuesta. Vuelve mañana para otro repaso.</p>
                ) : (
                  <Button
                    variant="filled"
                    className="min-h-[44px]"
                    onClick={() => commit(() => updateDaily(review, 'next'))}
                  >
                    Siguiente pregunta
                  </Button>
                )}
              </>
            )}
            {failure}
            <Button variant="ghost" className="min-h-[44px]" onClick={() => setOpen(false)}>
              Volver al manual
            </Button>
          </DialogContent>
        </Dialog>
      )}
    </section>
  )
}
