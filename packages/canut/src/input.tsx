import { Input as BaseInput } from '@base-ui/react/input'
import type { ReactElement } from 'react'

const INPUT_CLASS =
  'h-10 w-full rounded-md border border-line-strong bg-surface px-3 text-sm text-fg placeholder:text-fg-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 aria-invalid:border-danger'

export type InputProps = Omit<BaseInput.Props, 'className' | 'render' | 'style'>

export function Input(props: InputProps): ReactElement {
  return <BaseInput {...props} className={INPUT_CLASS} />
}
