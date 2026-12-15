import { Button as BaseButton } from '@base-ui/react/button'
import type { ReactElement } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

const button = cva(
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
  {
    defaultVariants: { size: 'md', variant: 'primary' },
    variants: {
      size: {
        lg: 'h-12 px-6 text-base',
        md: 'h-10 px-4 text-sm',
        sm: 'h-8 px-3 text-sm',
      },
      variant: {
        ghost: 'text-fg hover:bg-surface-muted',
        primary: 'bg-accent text-on-accent hover:bg-accent-hover',
        secondary: 'border border-line-strong bg-surface text-fg hover:bg-surface-muted',
      },
    },
  },
)

export type ButtonProps = Omit<BaseButton.Props, 'className' | 'render' | 'style'> &
  VariantProps<typeof button>

export function Button({ size, variant, ...props }: ButtonProps): ReactElement {
  return <BaseButton {...props} className={button({ size, variant })} />
}
