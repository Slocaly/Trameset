import { cva } from 'class-variance-authority'

const toolbarStyles = cva(
  'flex w-fit gap-1 rounded-full border border-line bg-surface p-1 shadow-lg',
  {
    defaultVariants: { orientation: 'horizontal' },
    variants: {
      orientation: {
        horizontal: 'flex-row',
        vertical: 'flex-col',
      },
    },
  },
)

export { toolbarStyles }
