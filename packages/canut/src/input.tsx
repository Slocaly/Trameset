import { Input as BaseInput } from '@base-ui/react/input'
import { INPUT_CLASS } from './input.styles.ts'
import type { ReactElement } from 'react'

export type InputProps = Omit<BaseInput.Props, 'className' | 'render' | 'style'>

export function Input(props: InputProps): ReactElement {
  return <BaseInput {...props} className={INPUT_CLASS} />
}
