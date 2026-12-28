import { Cloud, CloudOff } from 'lucide-react'
import type { JSX } from 'react'
import { ToolbarButton } from '@trameset/canut/toolbar-button'
import { useTranslation } from 'react-i18next'

interface CloudsButtonProps {
  readonly onToggle: () => void
  readonly shown: boolean
}

export function CloudsButton({ onToggle, shown }: CloudsButtonProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const Icon = shown ? CloudOff : Cloud

  return (
    <ToolbarButton label={t(shown ? 'page.hideClouds' : 'page.showClouds')} onClick={onToggle}>
      <Icon aria-hidden="true" />
    </ToolbarButton>
  )
}
