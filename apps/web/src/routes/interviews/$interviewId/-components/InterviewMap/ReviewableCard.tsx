import type { JSX } from 'react'
import { RatingDot } from './RatingDot.tsx'
import { useId } from 'react'

const BORDERS: Record<string, string> = {
  average: 'border-warning ring-1 ring-warning',
  good: 'border-success ring-1 ring-success',
  weak: 'border-danger ring-1 ring-danger',
}

interface ReviewableCardProps {
  readonly label: string
  readonly rating?: string | undefined
}

export function ReviewableCard({ label, rating }: ReviewableCardProps): JSX.Element {
  const ratingId = useId()

  return (
    <button
      aria-describedby={ratingId}
      aria-label={label}
      className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border bg-surface p-4 text-left font-semibold shadow-sm focus-visible:outline-2 focus-visible:outline-accent ${BORDERS[rating ?? ''] ?? 'border-line'}`}
      type="button"
    >
      {label}
      <RatingDot id={ratingId} rating={rating} />
    </button>
  )
}
