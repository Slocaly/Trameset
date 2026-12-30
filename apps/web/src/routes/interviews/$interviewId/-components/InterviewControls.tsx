import { FinishInterview } from './FinishInterview.tsx'
import type { JSX } from 'react'
import { SegmentedControl } from '@trameset/canut/segmented-control'
import { SegmentedControlItem } from '@trameset/canut/segmented-control-item'
import { useTranslation } from 'react-i18next'

interface InterviewControlsProps {
  readonly finished: boolean
  readonly interviewId: string
  readonly onViewChange: (view: 'list' | 'map') => void
  readonly view: 'list' | 'map'
}

export function InterviewControls({
  finished,
  interviewId,
  onViewChange,
  view,
}: InterviewControlsProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const change = (chosen: string): void => {
    onViewChange(chosen === 'map' ? 'map' : 'list')
  }

  return (
    <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
      <SegmentedControl aria-label={t('page.view.label')} onValueChange={change} value={view}>
        <SegmentedControlItem value="list">{t('page.view.list')}</SegmentedControlItem>
        <SegmentedControlItem value="map">{t('page.view.map')}</SegmentedControlItem>
      </SegmentedControl>
      {view === 'list' && <FinishInterview finished={finished} interviewId={interviewId} />}
    </div>
  )
}
