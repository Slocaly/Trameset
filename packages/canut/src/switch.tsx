import { switchStyles, switchThumbStyles } from './switch.styles.ts'
import { Switch as BaseSwitch } from '@base-ui/react/switch'
import type { ReactElement } from 'react'

export type SwitchProps = Omit<BaseSwitch.Root.Props, 'children' | 'className' | 'render' | 'style'>

export function Switch(props: SwitchProps): ReactElement {
  return (
    <BaseSwitch.Root {...props} className={switchStyles}>
      <BaseSwitch.Thumb className={switchThumbStyles} />
    </BaseSwitch.Root>
  )
}
