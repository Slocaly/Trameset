import type { JSX, MouseEvent } from 'react'
import { UnfoldIcon } from './UnfoldIcon.tsx'
import { useTranslation } from 'react-i18next'

interface FollowUpsToggleProps {
  readonly isUnfolded: boolean
  readonly label: string
  readonly onToggle: () => void
}

export function FollowUpsToggle({
  isUnfolded,
  label,
  onToggle,
}: FollowUpsToggleProps): JSX.Element {
  const { t } = useTranslation('interviews')

  const toggle = (event: MouseEvent): void => {
    event.stopPropagation()
    onToggle()
  }

  return (
    <button
      aria-expanded={isUnfolded}
      aria-label={t('page.followUps', { question: label })}
      className="mx-auto mt-1 flex size-8 cursor-pointer items-center justify-center rounded-full border border-line bg-surface shadow-sm focus-visible:outline-2 focus-visible:outline-accent"
      onClick={toggle}
      type="button"
    >
      <UnfoldIcon isUnfolded={isUnfolded} />
    </button>
  )
}
