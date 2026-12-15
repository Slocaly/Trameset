import { cva } from 'class-variance-authority'

const spinnerStyles = cva('inline-block animate-spin text-accent motion-reduce:animate-none', {
  defaultVariants: { size: 'md' },
  variants: {
    size: {
      lg: 'size-10',
      md: 'size-6',
      sm: 'size-4',
    },
  },
})

const spinnerIconStyles = 'size-full fill-none stroke-current stroke-3'

export { spinnerIconStyles, spinnerStyles }
