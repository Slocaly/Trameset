import type { ChangeEvent, ComponentPropsWithRef, ReactElement } from 'react'
import { textareaStyles } from './Textarea.styles.ts'
import { useCallback } from 'react'

export type TextareaProps = Omit<
  ComponentPropsWithRef<'textarea'>,
  'children' | 'className' | 'defaultValue' | 'form' | 'style' | 'value'
> & {
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly value?: string | undefined
}

export function Textarea({ onChange, onValueChange, ...props }: TextareaProps): ReactElement {
  const changeValue = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>): void => {
      onChange?.(event)
      onValueChange?.(event.target.value)
    },
    [onChange, onValueChange],
  )

  return <textarea {...props} className={textareaStyles} onChange={changeValue} />
}
