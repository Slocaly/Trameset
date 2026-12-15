import { cva } from 'class-variance-authority'

const separatorStyles = cva('shrink-0 bg-line', {
  defaultVariants: { orientation: 'horizontal' },
  variants: {
    orientation: {
      horizontal: 'h-px w-full',
      vertical: 'w-px self-stretch',
    },
  },
})

export { separatorStyles }
