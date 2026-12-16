import type { ButtonHTMLAttributes, HTMLAttributes, ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { buttonStyles } from './Button.styles.ts'
import { useRender } from '@base-ui/react/use-render'

type ButtonVariantProps = VariantProps<typeof buttonStyles>

type ButtonAsButtonProps = ButtonVariantProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style'> & { as?: undefined }

type ButtonAsElementProps = ButtonVariantProps &
  Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> & { as: ReactElement }

export type ButtonProps = ButtonAsButtonProps | ButtonAsElementProps

export function Button({ as, size, variant, ...props }: ButtonProps): ReactElement {
  return useRender({
    defaultTagName: 'button',
    props: {
      type: as ? undefined : 'button',
      ...props,
      className: buttonStyles({ size, variant }),
    },
    render: as,
  })
}
