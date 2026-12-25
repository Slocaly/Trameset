import { Input as BaseInput } from '@base-ui/react/input'
import type { ReactElement } from 'react'
import { inputStyles } from './Input.styles.ts'

export type InputProps = Omit<BaseInput.Props, 'className' | 'form' | 'render' | 'style'>

export function Input(props: InputProps): ReactElement {
  return <BaseInput autoComplete="off" {...props} className={inputStyles} />
}
