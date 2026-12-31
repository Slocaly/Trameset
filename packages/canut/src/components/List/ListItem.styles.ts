import { cva } from 'class-variance-authority'

const listItemStyles = cva(
  'flex min-h-11 w-full cursor-pointer flex-col items-start justify-center gap-0.5 px-3 py-2 text-left text-sm text-fg transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent aria-[current]:bg-accent-subtle disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none',
  {
    defaultVariants: { variant: 'default' },
    variants: {
      variant: {
        danger: 'shadow-[inset_4px_0_0_var(--color-danger)]',
        default: '',
        success: 'shadow-[inset_4px_0_0_var(--color-success)]',
        warning: 'shadow-[inset_4px_0_0_var(--color-warning)]',
      },
    },
  },
)

const listItemDescriptionStyles = 'text-xs whitespace-pre-line text-fg-muted'

export { listItemDescriptionStyles, listItemStyles }
