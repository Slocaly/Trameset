import type { ReactElement, ReactNode } from 'react'
import { use, useMemo } from 'react'
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import { ToolbarOrientation } from './toolbar-orientation.ts'
import { Tooltip } from '@trameset/canut/tooltip'
import { toolbarButtonStyles } from './ToolbarButton.styles.ts'

export interface ToolbarButtonProps {
  readonly children: ReactNode
  readonly disabled?: boolean | undefined
  readonly label: string
  readonly onClick?: (() => void) | undefined
}

export function ToolbarButton({
  children,
  disabled,
  label,
  onClick,
}: ToolbarButtonProps): ReactElement {
  const orientation = use(ToolbarOrientation)
  const button = useMemo(
    () => (
      <BaseToolbar.Button
        aria-label={label}
        className={toolbarButtonStyles}
        disabled={disabled}
        onClick={onClick}
      >
        {children}
      </BaseToolbar.Button>
    ),
    [children, disabled, label, onClick],
  )

  const side = orientation === 'vertical' ? 'right' : 'top'

  return <Tooltip content={label} side={side} trigger={button} />
}
