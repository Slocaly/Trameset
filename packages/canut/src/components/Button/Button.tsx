import { Button as BaseButton } from '@base-ui/react/button'
import type { ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { buttonStyles } from './Button.styles.ts'

export type ButtonProps = Omit<
  BaseButton.Props,
  'className' | 'form' | 'nativeButton' | 'render' | 'style'
> &
  VariantProps<typeof buttonStyles>

export function Button({ size, variant, ...props }: ButtonProps): ReactElement {
  return <BaseButton {...props} className={buttonStyles({ size, variant })} />
}
