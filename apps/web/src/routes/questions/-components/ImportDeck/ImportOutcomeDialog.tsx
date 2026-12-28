import { DeckConflict } from './DeckConflict.tsx'
import { Dialog } from '@trameset/canut/dialog'
import type { JSX } from 'react'
import type { Outcome } from './use-deck-import.ts'
import { useTranslation } from 'react-i18next'

interface ImportOutcomeDialogProps {
  readonly onClose: () => void
  readonly outcome: Outcome
}

export function ImportOutcomeDialog({ onClose, outcome }: ImportOutcomeDialogProps): JSX.Element {
  const { t } = useTranslation('questions')
  const content =
    typeof outcome === 'object' ? (
      <DeckConflict deck={outcome.conflict} onDone={onClose} />
    ) : (
      <p>{t('import.invalid')}</p>
    )

  return (
    <Dialog
      onOpenChange={onClose}
      open={outcome !== undefined}
      title={outcome === 'invalid' ? t('import.invalidTitle') : t('import.conflictTitle')}
    >
      {content}
    </Dialog>
  )
}
