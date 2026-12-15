import { cva } from 'class-variance-authority'

const cardStyles = cva('flex flex-col gap-2 rounded-lg p-4 text-fg', {
  defaultVariants: { variant: 'default' },
  variants: {
    variant: {
      default: 'border border-line bg-surface shadow-sm',
      muted: 'bg-surface-muted',
    },
  },
})

export { cardStyles }
