import type { ReactElement, ReactNode } from 'react'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { tabPanelStyles } from './TabPanel.styles.ts'

export interface TabPanelProps {
  readonly children: ReactNode
  readonly value: string
}

export function TabPanel({ children, value }: TabPanelProps): ReactElement {
  return (
    <BaseTabs.Panel className={tabPanelStyles} value={value}>
      {children}
    </BaseTabs.Panel>
  )
}
