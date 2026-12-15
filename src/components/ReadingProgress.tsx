import { useLayoutEffect, useState, type RefObject } from 'react'

interface ReadingProgressProps {
  viewport: RefObject<HTMLDivElement | null>
  onRead?: () => void
}

export function ReadingProgress({ viewport, onRead }: ReadingProgressProps) {
  const [percent, setPercent] = useState(0)
  useLayoutEffect(() => {
    const el = viewport.current
    if (!el) return
    const measure = () => {
      if (!el.clientHeight) return
      const range = el.scrollHeight - el.clientHeight
      const atEnd = el.scrollTop >= range - 2
      setPercent(atEnd ? 100 : Math.max(0, Math.floor((100 * el.scrollTop) / range)))
      if (atEnd) onRead?.()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    el.addEventListener('scroll', measure, { passive: true })
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', measure)
    }
  }, [viewport, onRead])

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div
        role="progressbar"
        aria-label="Lectura de la lección"
        aria-valuenow={percent}
        className="h-1 w-full bg-outline-variant/50"
      >
        <div className="h-full origin-left bg-primary" style={{ transform: `scaleX(${percent / 100})` }} />
      </div>
      <div aria-hidden="true" className="absolute inset-y-[12%] left-0.5 w-2 sm:left-2 sm:w-3">
        <div className="h-full w-1.5 bg-on-surface/25 [mask-image:repeating-linear-gradient(to_bottom,black_0_2px,transparent_2px_9px)] sm:w-2" />
        <div
          className="absolute h-1 w-full -translate-y-1/2 rounded-full bg-primary-ink"
          style={{ top: `${percent}%` }}
        />
      </div>
    </div>
  )
}
