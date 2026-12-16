import type { AnchorHTMLAttributes, ReactElement } from 'react'
import { Button as BaseButton } from '@base-ui/react/button'
import type { VariantProps } from 'class-variance-authority'
import { buttonStyles } from './Button.styles.ts'

type ButtonVariantProps = VariantProps<typeof buttonStyles>

type ButtonAsButtonProps = ButtonVariantProps &
  Omit<
    BaseButton.Props,
    'className' | 'focusableWhenDisabled' | 'nativeButton' | 'render' | 'style'
  > & { as?: 'button' }

type ButtonAsLinkProps = ButtonVariantProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'style'> & { as: 'a' }

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

export function Button(props: ButtonProps): ReactElement {
  if (props.as === 'a') {
    const { as: _as, children, size, variant, ...anchorProps } = props
    return (
      <a {...anchorProps} className={buttonStyles({ size, variant })}>
        {children}
      </a>
    )
  }
  const { as: _as, size, variant, ...buttonProps } = props
  return <BaseButton {...buttonProps} className={buttonStyles({ size, variant })} />
}
