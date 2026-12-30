import type { ChangeEvent, ComponentPropsWithRef, ReactElement } from 'react'
import { textareaStyles } from './Textarea.styles.ts'
import { useCallback } from 'react'

export type TextareaProps = Omit<
  ComponentPropsWithRef<'textarea'>,
  'children' | 'className' | 'defaultValue' | 'form' | 'onChange' | 'style' | 'value'
> & {
  readonly onValueChange: (value: string) => void
  readonly value: string
}

export function Textarea({ onValueChange, ...props }: TextareaProps): ReactElement {
  const changeValue = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>): void => {
      onValueChange(event.target.value)
    },
    [onValueChange],
  )

  return <textarea {...props} className={textareaStyles} onChange={changeValue} />
}
