import { cva } from 'class-variance-authority'

const menuItemStyles = cva(
  'cursor-pointer rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[highlighted]:bg-accent-subtle',
  {
    defaultVariants: { variant: 'default' },
    variants: {
      variant: {
        default: 'text-fg',
        destructive: 'text-danger',
      },
    },
  },
)

export { menuItemStyles }
