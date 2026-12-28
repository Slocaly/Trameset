import type { ChangeEvent, JSX } from 'react'
import { startTransition, useRef } from 'react'
import { Button } from '@trameset/canut/button'
import { ImportOutcomeDialog } from './ImportOutcomeDialog.tsx'
import { Upload } from 'lucide-react'
import { useDeckImport } from './use-deck-import.ts'
import { useTranslation } from 'react-i18next'

export function ImportDeck(): JSX.Element {
  const { t } = useTranslation('questions')
  const input = useRef<HTMLInputElement>(null)
  const { dismiss, importFile, isLoading, outcome } = useDeckImport()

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

  return (
    <>
      <Button disabled={isLoading} onClick={chooseFile} variant="secondary">
        <Upload aria-hidden="true" size={16} />
        {t('import.trigger')}
      </Button>
      <input
        accept=".trameset"
        aria-label={t('import.file')}
        className="hidden"
        onChange={readChosenFile}
        ref={input}
        type="file"
      />
      <ImportOutcomeDialog onClose={dismiss} outcome={outcome} />
    </>
  )
}
