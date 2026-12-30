import type { ComponentPropsWithRef, ReactElement } from 'react'
import { textareaStyles } from './Textarea.styles.ts'

export type TextareaProps = Omit<
  ComponentPropsWithRef<'textarea'>,
  'children' | 'className' | 'defaultValue' | 'form' | 'style'
>

export function Textarea(props: TextareaProps): ReactElement {
  return <textarea {...props} className={textareaStyles} />
}
