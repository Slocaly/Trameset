import type { ReactElement, ReactNode } from 'react'
import { Select as BaseSelect } from '@base-ui/react/select'
import { SelectSurface } from './select-surface.tsx'
import { selectPositionerStyles } from './select-popup.styles.ts'

export function SelectPopup({ children }: { readonly children: ReactNode }): ReactElement {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner className={selectPositionerStyles} sideOffset={4}>
        <SelectSurface>{children}</SelectSurface>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )
}
