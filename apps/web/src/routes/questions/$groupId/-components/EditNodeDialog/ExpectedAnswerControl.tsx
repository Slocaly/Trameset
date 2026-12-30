import type { JSX } from 'react'
import { Textarea } from '@trameset/canut/textarea'

interface ExpectedAnswerControlProps {
  readonly id?: string | undefined
  readonly onChange?: ((expectedAnswer: string) => void) | undefined
  readonly value?: string | undefined
}

export function ExpectedAnswerControl({
  id,
  onChange,
  value,
}: ExpectedAnswerControlProps): JSX.Element {
  const change = (expectedAnswer: string): void => {
    onChange?.(expectedAnswer)
  }

  return <Textarea id={id} onValueChange={change} value={value ?? ''} />
}
