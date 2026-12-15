import type { ReactElement, ReactNode } from 'react'
import { Select as BaseSelect } from '@base-ui/react/select'
import { selectPopupStyles } from './select-surface.styles.ts'

export function SelectSurface({ children }: { readonly children: ReactNode }): ReactElement {
  return (
    <BaseSelect.Popup className={selectPopupStyles}>
      <BaseSelect.List>{children}</BaseSelect.List>
    </BaseSelect.Popup>
  )
}
