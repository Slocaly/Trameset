import { Checkbox } from '@trameset/canut/checkbox'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

interface MustAskControlProps {
  readonly id?: string | undefined
  readonly onChange?: ((mustAsk: boolean) => void) | undefined
  readonly value?: boolean | undefined
}

export function MustAskControl({ id, onChange, value }: MustAskControlProps): JSX.Element {
  const { t } = useTranslation('questions')

  const change = (mustAsk: boolean): void => {
    onChange?.(mustAsk)
  }

  return (
    <Checkbox
      aria-label={t('edit.mustAsk')}
      checked={value === true}
      id={id}
      onCheckedChange={change}
    />
  )
}
