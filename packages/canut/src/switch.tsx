import { Switch as BaseSwitch } from '@base-ui/react/switch'
import type { ReactElement } from 'react'
import { switchStyles } from './switch.styles.ts'

export type SwitchProps = Omit<BaseSwitch.Root.Props, 'children' | 'className' | 'render' | 'style'>

export function Switch(props: SwitchProps): ReactElement {
  return (
    <BaseSwitch.Root {...props} className={switchStyles.root}>
      <BaseSwitch.Thumb className={switchStyles.thumb} />
    </BaseSwitch.Root>
  )
}
