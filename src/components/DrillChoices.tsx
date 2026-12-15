import { ActionTile } from '@teaspoonlabs/protocol-apds'
import { Stack } from '@teaspoonlabs/protocol-apds/composition'
import type { ChoiceId, DrillQuestion } from '@/lib/lesson-drill'

interface DrillChoicesProps {
  current: DrillQuestion
  choice?: ChoiceId
  onChoose: (id: ChoiceId) => void
}

export function DrillChoices({ current, choice, onChoose }: DrillChoicesProps) {
  return (
    <Stack gap="sm" role="group" aria-label="Opciones de respuesta">
      {current.order.map((id, index) => {
        const selected = choice === id
        const correct = Boolean(choice && current.item.correctId === id)
        const status =
          selected && correct
            ? 'Tu respuesta · Correcta'
            : correct
              ? 'Correcta'
              : selected
                ? 'Tu respuesta'
                : undefined

        return (
          <ActionTile.Root
            key={id}
            disabled={Boolean(choice)}
            aria-pressed={choice ? selected : undefined}
            onClick={() => {
              if (!choice) onChoose(id)
            }}
          >
            <ActionTile.Leading>{index + 1}.</ActionTile.Leading>
            <ActionTile.Content>
              <ActionTile.Label>{current.item.options[id]}</ActionTile.Label>
              {status && <ActionTile.Description>{status}</ActionTile.Description>}
            </ActionTile.Content>
          </ActionTile.Root>
        )
      })}
    </Stack>
  )
}
