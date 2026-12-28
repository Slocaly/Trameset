import { copyDeck, saveDeck } from './save-deck.ts'
import { Button } from '@trameset/canut/button'
import type { DeckFile } from '#src/routes/questions/-db/deck-file.schema.ts'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

interface DeckConflictProps {
  readonly deck: DeckFile
  readonly onDone: () => void
}

export function DeckConflict({ deck, onDone }: DeckConflictProps): JSX.Element {
  const { t } = useTranslation('questions')

  function replace(): void {
    saveDeck(deck)
    onDone()
  }

  function keepCopy(): void {
    saveDeck(copyDeck(deck, t('import.copyName', { name: deck.group.name })))
    onDone()
  }

  return (
    <div className="grid gap-4">
      <p>{t('import.conflict')}</p>
      <div className="flex flex-wrap justify-end gap-2">
        <Button onClick={onDone} variant="secondary">
          {t('import.cancel')}
        </Button>
        <Button onClick={keepCopy} variant="secondary">
          {t('import.copy')}
        </Button>
        <Button onClick={replace}>{t('import.replace')}</Button>
      </div>
    </div>
  )
}
