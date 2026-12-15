import { Button, Icon } from '@teaspoonlabs/protocol-apds'
import type { Question } from '@/types/exam'

export function QuestionSource({ question, onOpenManual }: {
  question: Question
  onOpenManual: (chapter: number, page?: number | null) => void
}) {
  const { chapter, manualPage, manualExcerpt, edition, section } = question
  if (!manualPage && !manualExcerpt && !edition) return null
  return (
    <footer className="mt-3 min-w-0 space-y-2 border-t border-current/15 pt-2 text-xs" data-question-source>
      <p className="break-words opacity-80">
        {edition ? `Fuente de la pregunta · ${edition}` : 'Referencia de la pregunta · CONASET'}
        {manualPage ? ` · p. ${manualPage}` : ''}
        {section ? ` · ${section}` : ''}
      </p>
      {manualExcerpt?.trim() && (
        <details className="min-w-0">
          <summary className="cursor-pointer rounded py-1 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Leer extracto de referencia</summary>
          <p className="mt-2 whitespace-pre-line break-words leading-relaxed opacity-90">{manualExcerpt}</p>
        </details>
      )}
      {manualPage && (
        <Button variant="ghost" size="sm" onClick={() => onOpenManual(chapter, question.readerPage ?? manualPage)}>
          <Icon name="menu_book" size={14} />
          <span>{question.readerPage ? 'Repasar la lección relacionada' : `Ver pág. ${manualPage} en el lector`}</span>
        </Button>
      )}
    </footer>
  )
}
