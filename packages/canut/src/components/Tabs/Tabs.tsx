import type { ReactElement, ReactNode } from 'react'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { tabsStyles } from './Tabs.styles.ts'

export interface TabsProps {
  readonly children: ReactNode
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly value?: string | undefined
}

export function Tabs({ children, ...props }: TabsProps): ReactElement {
  return (
    <BaseTabs.Root {...props} className={tabsStyles}>
      {children}
    </BaseTabs.Root>
  )
}
