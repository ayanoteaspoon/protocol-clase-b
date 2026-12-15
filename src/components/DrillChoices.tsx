import { cn } from '@teaspoonlabs/protocol-apds'
import type { ChoiceId, DrillQuestion } from '@/lib/lesson-drill'

interface DrillChoicesProps {
  current: DrillQuestion
  choice?: ChoiceId
  onChoose: (id: ChoiceId) => void
}

export function DrillChoices({ current, choice, onChoose }: DrillChoicesProps) {
  return (
    <div className="grid gap-2">
      {current.order.map((id, index) => {
        const selected = choice === id
        const correct = choice && current.item.correctId === id
        return (
          <button
            key={id}
            type="button"
            disabled={Boolean(choice)}
            onClick={() => onChoose(id)}
            className={cn(
              'flex min-h-[48px] items-center gap-3 rounded-xl border px-3 py-2 text-left text-sm enabled:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2',
              correct
                ? 'border-path-done bg-path-done/10'
                : selected
                  ? 'border-danger bg-danger-container text-on-danger-container'
                  : 'border-outline-variant bg-surface enabled:hover:bg-surface-container-highest'
            )}
          >
            <span aria-hidden="true" className="font-mono">
              {index + 1}.
            </span>
            <span>
              {current.item.options[id]}
              {selected && <strong className="block text-xs">Tu respuesta</strong>}
              {correct && <strong className="block text-xs text-path-done">Correcta</strong>}
            </span>
          </button>
        )
      })}
    </div>
  )
}
