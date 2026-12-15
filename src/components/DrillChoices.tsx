import { ChoiceCard } from '@teaspoonlabs/protocol-apds'
import type { ChoiceId, DrillQuestion } from '@/lib/lesson-drill'

interface DrillChoicesProps {
  current: DrillQuestion
  choice?: ChoiceId
  onChoose: (id: ChoiceId) => void
}

export function DrillChoices({ current, choice, onChoose }: DrillChoicesProps) {
  return (
    <ChoiceCard.Root
      type="multiple"
      aria-label="Opciones de respuesta"
      value={choice ? [choice] : []}
      disabled={Boolean(choice)}
      onValueChange={(values) => {
        if (choice) return
        const picked = values.find((v) => v !== choice)
        if (picked) onChoose(picked as ChoiceId)
      }}
    >
      {current.order.map((id, index) => {
        const selected = choice === id
        const correct = Boolean(choice && current.item.correctId === id)
        const tone = correct ? 'success' : selected ? 'danger' : choice ? 'muted' : 'default'
        const status =
          selected && correct
            ? 'Tu respuesta · Correcta'
            : correct
              ? 'Correcta'
              : selected
                ? 'Tu respuesta'
                : undefined

        return (
          <ChoiceCard.Item key={id} value={id} tone={tone}>
            <ChoiceCard.Leading>{index + 1}.</ChoiceCard.Leading>
            <ChoiceCard.Content>
              <ChoiceCard.Label>{current.item.options[id]}</ChoiceCard.Label>
              {status && <ChoiceCard.Description>{status}</ChoiceCard.Description>}
            </ChoiceCard.Content>
          </ChoiceCard.Item>
        )
      })}
    </ChoiceCard.Root>
  )
}
