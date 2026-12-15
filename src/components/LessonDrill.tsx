import { useLayoutEffect, useRef, useState } from 'react'
import { Button } from '@teaspoonlabs/protocol-apds'
import { drillSource, lessonDrills } from '@/data/lesson-drills'
import { drawDrill, gradeChoice, type ChoiceId, type DrillQuestion } from '@/lib/lesson-drill'

import { DrillChoices } from './DrillChoices'

interface Attempt {
  questions: DrillQuestion[]
  index: number
  choice?: ChoiceId
}

interface LessonDrillProps {
  lessonId: string
  draws: Map<string, string[]>
}

export function LessonDrill({ lessonId, draws }: LessonDrillProps) {
  const [attempt, setAttempt] = useState<Attempt>()
  const [reviewing, setReviewing] = useState(false)
  const panel = useRef<HTMLElement>(null)
  const question = useRef<HTMLHeadingElement>(null)
  const correction = useRef<HTMLDivElement>(null)
  const current = attempt?.questions[attempt.index]
  const feedback = current && attempt?.choice && gradeChoice(current.item, attempt.choice)

  function start() {
    const questions = drawDrill(lessonDrills, lessonId, draws.get(lessonId))
    draws.set(
      lessonId,
      questions.map((q) => q.item.id)
    )
    setAttempt({ questions, index: 0 })
  }

  useLayoutEffect(() => {
    if (!attempt || reviewing) return
    const target = attempt.choice ? correction.current : question.current
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest' })
    if (!attempt.choice) panel.current?.scrollIntoView({ block: 'start' })
  }, [attempt, reviewing])

  function review(section: string) {
    const headings = panel.current?.closest('article[data-lesson]')?.querySelectorAll<HTMLElement>('[data-passage]')
    const heading = Array.from(headings ?? []).find((el) => el.dataset.passage === section)
    if (!heading) return
    setReviewing(true)
    heading.focus({ preventScroll: true })
    heading.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      {reviewing && (
        <div className="sticky bottom-2 z-10 flex justify-center">
          <Button className="min-h-[44px]" variant="filled" onClick={() => setReviewing(false)}>
            Volver a la práctica
          </Button>
        </div>
      )}
      <section
        ref={panel}
        aria-label="Práctica de la lección"
        className="scroll-mt-3 space-y-3 rounded-2xl border border-outline-variant bg-surface-container p-4 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Práctica de la lección</h2>
          <span className="text-xs text-on-surface-variant">
            {attempt ? `Pregunta ${attempt.index + 1} de ${attempt.questions.length}` : 'Opcional · 2 preguntas'}
          </span>
        </div>
        {!attempt || !current ? (
          <>
            <p className="text-sm text-on-surface-variant">
              Recuerda lo que leíste. Esta práctica no afecta tu avance ni la nota del control.
            </p>
            <Button className="min-h-[44px]" variant="tonal" onClick={start}>
              Practicar ahora
            </Button>
          </>
        ) : (
          <>
            <h3 ref={question} tabIndex={-1} className="text-base font-semibold">
              {current.item.prompt}
            </h3>
            {current.item.image && (
              <div className="flex justify-center rounded-xl bg-white p-2 border border-outline-variant">
                <img
                  src={`${import.meta.env.BASE_URL}${current.item.image.replace(/^\//, '')}`}
                  alt={current.item.imageAlt ?? 'Imagen de apoyo de la pregunta'}
                  className="max-h-48 object-contain"
                />
              </div>
            )}
            <DrillChoices
              current={current}
              choice={attempt.choice}
              onChoose={(choice) => setAttempt({ ...attempt, choice })}
            />
            {feedback && (
              <div ref={correction} tabIndex={-1} className="space-y-2 rounded-xl bg-surface p-3 text-sm">
                <p className="font-semibold">
                  {feedback.correct ? '¡Correcto!' : `Respuesta correcta: ${feedback.answer}`}
                </p>
                <p>{feedback.why}</p>
                <p className="text-xs text-on-surface-variant">
                  {drillSource.edition} · pág. {current.item.page}
                </p>
                <button
                  type="button"
                  className="min-h-[44px] cursor-pointer text-left font-semibold text-primary-ink underline"
                  onClick={() => review(current.item.section)}
                >
                  Volver al texto · {current.item.section}
                </button>
                {attempt.index + 1 < attempt.questions.length ? (
                  <Button
                    className="min-h-[44px] w-full"
                    variant="tonal"
                    onClick={() => setAttempt({ questions: attempt.questions, index: attempt.index + 1 })}
                  >
                    Siguiente pregunta
                  </Button>
                ) : (
                  <>
                    <p className="text-sm font-semibold">Práctica terminada. Puedes continuar a tu ritmo.</p>
                    <Button className="min-h-[44px] w-full" variant="tonal" onClick={start}>
                      Practicar de nuevo
                    </Button>
                  </>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}
