import type { ChangeEvent, JSX } from 'react'
import { startTransition, useRef } from 'react'
import { Button } from '@trameset/canut/button'
import { DeckConflict } from './DeckConflict.tsx'
import { Upload } from 'lucide-react'
import { useDeckImport } from './use-deck-import.ts'
import { useTranslation } from 'react-i18next'

interface ImportDeckProps {
  readonly onDone: () => void
}

export function ImportDeck({ onDone }: ImportDeckProps): JSX.Element {
  const { t } = useTranslation('questions')
  const input = useRef<HTMLInputElement>(null)
  const { importFile, isLoading, outcome } = useDeckImport(onDone)

  function chooseFile(): void {
    input.current?.click()
  }

  function readChosenFile({ target }: ChangeEvent<HTMLInputElement>): void {
    const file = target.files?.[0]
    target.value = ''

    if (file) {
      startTransition(async () => {
        await importFile(file)
      })
    }
  }

  if (typeof outcome === 'object') {
    return <DeckConflict deck={outcome.conflict} onDone={onDone} />
  }

  return (
    <div className="grid gap-4">
      {outcome === 'invalid' && <p role="alert">{t('import.invalid')}</p>}
      <Button disabled={isLoading} onClick={chooseFile}>
        <Upload aria-hidden="true" size={16} />
        {t('import.choose')}
      </Button>
      <input
        accept=".trameset"
        aria-label={t('import.file')}
        className="hidden"
        onChange={readChosenFile}
        ref={input}
        type="file"
      />
    </div>
  )
}
