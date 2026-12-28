import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

interface RatingMarkProps {
  readonly rating: string
}

const dotColors: Record<string, string> = {
  average: 'bg-warning',
  good: 'bg-success',
  weak: 'bg-danger',
}

export function RatingMark({ rating }: RatingMarkProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const labels: Record<string, string> = {
    average: t('page.rating.average'),
    good: t('page.rating.good'),
    weak: t('page.rating.weak'),
  }

  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className={`size-3 rounded-full ${dotColors[rating]}`} />
      {labels[rating]}
    </span>
  )
}
