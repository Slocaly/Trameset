import type { ReactElement, ReactNode } from 'react'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { tabStyles } from './Tab.styles.ts'

export interface TabProps {
  readonly children: ReactNode
  readonly disabled?: boolean | undefined
  readonly value: string
}

export function Tab({ children, disabled, value }: TabProps): ReactElement {
  return (
    <BaseTabs.Tab className={tabStyles} disabled={disabled} value={value}>
      {children}
    </BaseTabs.Tab>
  )
}
