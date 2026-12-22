import type { ReactElement, ReactNode } from 'react'
import { tabIndicatorStyles, tabListStyles } from './TabList.styles.ts'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'

export interface TabListProps {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function TabList({ 'aria-label': ariaLabel, children }: TabListProps): ReactElement {
  return (
    <BaseTabs.List aria-label={ariaLabel} className={tabListStyles}>
      {children}
      <BaseTabs.Indicator className={tabIndicatorStyles} />
    </BaseTabs.List>
  )
}
