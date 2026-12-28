import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

const RATINGS = {
  average: { dot: 'bg-warning', label: 'page.rating.average' },
  good: { dot: 'bg-success', label: 'page.rating.good' },
  weak: { dot: 'bg-danger', label: 'page.rating.weak' },
} as const

interface RatingDotProps {
  readonly id?: string | undefined
  readonly rating?: string | undefined
}

export function RatingDot({ id, rating }: RatingDotProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const [, known] = Object.entries(RATINGS).find(([key]) => key === rating) ?? []

  return (
    <span className={`size-3 shrink-0 rounded-full ${known?.dot ?? 'bg-line-strong/40'}`}>
      {known && (
        <span className="sr-only" id={id}>
          {t(known.label)}
        </span>
      )}
    </span>
  )
}
