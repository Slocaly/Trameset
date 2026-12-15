import { Button as BaseButton } from '@base-ui/react/button'
import type { ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { button } from './button.styles.ts'

export type ButtonProps = Omit<BaseButton.Props, 'className' | 'render' | 'style'> &
  VariantProps<typeof button>

export function Button({ size, variant, ...props }: ButtonProps): ReactElement {
  return <BaseButton {...props} className={button({ size, variant })} />
}
