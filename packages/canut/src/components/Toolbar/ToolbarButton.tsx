import type { ReactElement, ReactNode } from 'react'
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import { Tooltip } from '@trameset/canut/tooltip'
import { toolbarButtonStyles } from './ToolbarButton.styles.ts'
import { useMemo } from 'react'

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

  return <Tooltip content={label} trigger={button} />
}
