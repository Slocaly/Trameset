import { useState, useTransition } from 'react'
import { Button } from '@trameset/canut/button'
import type { JSX } from 'react'
import { seedApp } from '#src/routes/-db/seed-app.ts'
import { useTranslation } from 'react-i18next'

export function SeedPanel(): JSX.Element {
  const { t } = useTranslation('devtools')
  const [seeded, setSeeded] = useState(false)

  const [isSeeding, startSeeding] = useTransition()

  const seed = (): void => {
    startSeeding(async () => {
      await seedApp()
      setSeeded(true)
    })
  }

  return (
    <div className="flex items-center gap-4 p-4">
      <Button disabled={isSeeding} onClick={seed}>
        {t('seed.action')}
      </Button>
      <output>{seeded && t('seed.done')}</output>
    </div>
  )
}
