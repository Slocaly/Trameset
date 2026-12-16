import { cva } from 'class-variance-authority'

const buttonStyles = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
  {
    defaultVariants: { size: 'md', variant: 'primary' },
    variants: {
      size: {
        lg: 'h-12 px-6 text-base',
        md: 'h-10 px-4 text-sm',
        sm: 'h-8 px-3 text-sm',
      },
      variant: {
        ghost: 'text-fg not-data-[disabled]:hover:bg-line',
        primary: 'bg-accent text-on-accent not-data-[disabled]:hover:bg-accent-hover',
        secondary: 'border border-line-strong bg-surface text-fg not-data-[disabled]:hover:bg-line',
      },
    },
  },
)

export { buttonStyles }
