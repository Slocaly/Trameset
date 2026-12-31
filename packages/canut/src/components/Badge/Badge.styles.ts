import { cva } from 'class-variance-authority'

const badgeStyles = cva(
  'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums',
  {
    defaultVariants: { variant: 'neutral' },
    variants: {
      variant: {
        danger: 'bg-danger text-surface',
        neutral: 'bg-surface-muted text-fg-muted',
      },
    },
  },
)

export { badgeStyles }
