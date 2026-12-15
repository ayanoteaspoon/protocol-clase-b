import { useEffect, useRef, useState } from 'react'
import { Button } from '@teaspoonlabs/protocol-apds'
import { directions, lookFromPointer, steps, turn, type View } from './view'

type Mode = 'plan-2d' | 'loading' | 'scene' | 'fallback'

function Plan({ step }: { step: number }) {
  const y = step === 0 ? 174 : 104
  return (
    <svg
      viewBox="0 0 320 214"
      role="img"
      aria-label={`Vista desde arriba. El auto apunta hacia arriba. ${steps[step].description}`}
      className="mx-auto max-h-72 w-full rounded-xl"
    >
      <rect width="320" height="214" fill="#364655" />
      <path d="M28 0V214M292 0V214" stroke="#f8fafc" strokeWidth="3" />
      <path d="M148 0V214" stroke="#e2e8f0" strokeWidth="3" strokeDasharray="16 12" />
      <path fill="#67e8f9" fillOpacity=".25" stroke="#67e8f9" d="M175 70L25 214H147Z" />
      <path d="M199 82L131 0H273Z" fill="#d8f8ff" fillOpacity=".14" />
      <rect x="181" y="40" width="66" height="111" rx="17" fill="#e4edf4" />
      <path fill="#243649" d="M190 63Q214 55 238 63V83H190ZM191 118H237V135H191Z" />
      <path d="M183 73H174" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" />
      <circle cx="199" cy="89" r="6" fill="#163948" />
      <path d="M214 32V10M206 18L214 10L222 18" stroke="#fff" strokeWidth="3" fill="none" />
      {step === 2 && <path d="M199 89L64 77V138Z" fill="#fef08a" opacity=".55" />}
      <g transform={`translate(91 ${y})`}>
        <path d="M0 -24V24M-13 -13H13" stroke="#101b29" strokeWidth="6" strokeLinecap="round" />
        <rect x="-13" y="-6" width="26" height="20" rx="7" fill="#ff802e" />
        <circle cy="-6" r="8" fill="#fff" />
      </g>
      <g fill="#fff" fontSize="15" fontWeight="600" textAnchor="middle">
        <text x="88" y={y - 32}>
          Ciclista
        </text>
        <text x="214" y="177">
          Tu auto
        </text>
        <text x="214" y="197" fill="#a5f3fc">
          Celeste: espejo
        </text>
      </g>
    </svg>
  )
}

export function BlindSpot() {
  const [mode, setMode] = useState<Mode>('plan-2d')
  const [step, setStep] = useState(0)
  const [view, setView] = useState<View>(steps[0])
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<ReturnType<typeof import('./scene').createScene> | null>(null)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  const enabled = mode === 'loading' || mode === 'scene'

  useEffect(() => {
    const el = canvas.current
    if (!enabled || !el) return
    let active = true
    function fallback() {
      if (active) setMode('fallback')
    }
    el.addEventListener('webglcontextlost', fallback)
    import('./scene')
      .then(({ createScene }) => {
        if (!active) return
        engine.current = createScene(el, fallback)
        setMode('scene')
      })
      .catch(fallback)
    return () => {
      active = false
      el.removeEventListener('webglcontextlost', fallback)
      drag.current = null
      engine.current?.dispose()
      engine.current = null
    }
  }, [enabled])

  useEffect(() => {
    engine.current?.show(view, steps[step].z)
  }, [view, step, mode])

  function advanceStep() {
    const next = (step + 1) % steps.length
    setStep(next)
    setView(steps[next])
  }

  function move(d: (typeof directions)[keyof typeof directions]) {
    setView((v) => turn(v, d.dx, d.dy))
  }

  const nextStep = (step + 1) % steps.length

  return (
    <section
      aria-label="Explora el punto ciego"
      className="my-4 space-y-3 rounded-2xl border border-outline-variant bg-surface-container p-3 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold">¿Dónde está la ciclista?</h3>
        <Button
          size="sm"
          variant="tonal"
          className="min-h-[44px]"
          onClick={() => {
            setView(steps[step])
            setMode(enabled ? 'plan-2d' : 'loading')
          }}
        >
          {enabled ? 'Ver plano 2D' : mode === 'fallback' ? 'Reintentar 3D' : 'Explorar en 3D'}
        </Button>
      </div>

      {enabled ? (
        <>
          <div className="relative mx-auto h-[min(46dvh,clamp(255px,48vw,380px))] max-w-[80dvh] overflow-hidden rounded-xl bg-slate-900">
            <canvas
              ref={canvas}
              tabIndex={0}
              aria-label="Vista desde el asiento del conductor. En escritorio mueve el puntero sobre la escena; en teléfono desliza con un dedo o usa las flechas del teclado."
              className="block size-full touch-none cursor-crosshair focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-yellow-300"
              onKeyDown={(e) => {
                const d = Object.entries(directions).find(([key]) => key === e.key)?.[1]
                if (d) {
                  e.preventDefault()
                  move(d)
                }
                if (e.key === 'Home') {
                  e.preventDefault()
                  setView(steps[step])
                }
              }}
              onPointerDown={(e) => {
                if ((e.pointerType !== 'touch' && e.pointerType !== 'pen') || !e.isPrimary) return
                e.currentTarget.setPointerCapture(e.pointerId)
                drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
              }}
              onPointerMove={(e) => {
                if (e.pointerType !== 'touch' && e.pointerType !== 'pen') {
                  const rect = e.currentTarget.getBoundingClientRect()
                  if (!rect.width || !rect.height) return
                  const nx = (e.clientX - rect.left) / rect.width - 0.5
                  const ny = (e.clientY - rect.top) / rect.height - 0.5
                  setView(lookFromPointer(steps[step], nx, ny))
                  return
                }
                const p = drag.current
                if (!p || p.id !== e.pointerId) return
                const gain = 115 / e.currentTarget.clientWidth
                const dx = (e.clientX - p.x) * gain
                const dy = (e.clientY - p.y) * gain
                p.x = e.clientX
                p.y = e.clientY
                setView((v) => turn(v, dx, dy))
              }}
              onLostPointerCapture={() => {
                drag.current = null
              }}
              onPointerCancel={() => {
                drag.current = null
              }}
              onPointerUp={() => {
                drag.current = null
              }}
            />
            {mode === 'loading' && (
              <p role="status" className="absolute inset-0 grid place-items-center text-white">
                Preparando la vista…
              </p>
            )}
          </div>
          <p className="text-xs text-on-surface-variant">
            En escritorio, mueve el puntero sobre la escena para mirar alrededor. En teléfono, desliza con un dedo;
            también puedes usar las flechas del teclado.
          </p>
        </>
      ) : (
        <>
          {mode === 'fallback' && (
            <p role="status" className="text-sm">
              No se pudo mostrar el 3D. Puedes seguir con el plano.
            </p>
          )}
          <Plan step={step} />
        </>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="min-w-0 flex-1 text-sm leading-relaxed" aria-live="polite">
          <strong>
            {step + 1} de 3 · {steps[step].title}:{' '}
          </strong>
          {steps[step].description}
        </p>
        <Button size="sm" variant="ghost" className="min-h-[44px] shrink-0" onClick={advanceStep}>
          {step === steps.length - 1 ? 'Volver al paso 1' : `Siguiente: ${steps[nextStep].title} →`}
        </Button>
      </div>

      <p className="text-xs leading-relaxed text-on-surface-variant">
        Antes de maniobrar, revisa los espejos y comprueba el punto ciego con una mirada breve. Lo que ves depende del
        vehículo, tu postura y el ajuste de los espejos.{' '}
        <a
          className="underline"
          href="https://mejoresconductores.conaset.cl/assets/data/pdf/B-ESP/Libro_para_la_conduccion_en_Chile_Clase_B_27-02-2026.pdf#page=21"
          target="_blank"
          rel="noreferrer"
        >
          CONASET, febrero de 2026, págs. 21–22 y 72
        </a>
        .
      </p>
    </section>
  )
}
