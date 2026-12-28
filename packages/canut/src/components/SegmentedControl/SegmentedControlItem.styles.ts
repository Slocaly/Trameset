import { cva } from 'class-variance-authority'

const segmentedControlItemStyles = cva(
  'inline-flex cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-[pressed]:shadow-sm data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 motion-reduce:transition-none',
  {
    defaultVariants: { variant: 'default' },
    variants: {
      variant: {
        danger: 'text-danger data-[pressed]:bg-danger data-[pressed]:text-on-accent',
        default: 'text-fg-muted hover:text-fg data-[pressed]:bg-surface data-[pressed]:text-fg',
        success: 'text-success data-[pressed]:bg-success data-[pressed]:text-on-accent',
        warning: 'text-warning data-[pressed]:bg-warning data-[pressed]:text-on-accent',
      },
    },
  },
)

const segmentedControlIconStyles = 'flex size-4 shrink-0 items-center justify-center'

export { segmentedControlIconStyles, segmentedControlItemStyles }
