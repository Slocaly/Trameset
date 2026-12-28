import { cva } from 'class-variance-authority'

const scaleItemStyles =
  'group relative flex h-10 cursor-pointer items-center gap-3 rounded-md px-2 text-sm text-fg-muted transition-colors not-first:before:absolute not-first:before:bottom-1/2 not-first:before:left-3.75 not-first:before:h-full not-first:before:w-0.5 not-first:before:bg-line-strong hover:text-fg focus-visible:outline-2 focus-visible:outline-accent data-[pressed]:font-semibold data-[pressed]:text-fg data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 motion-reduce:transition-none'

const scaleDotStyles = cva(
  'relative z-10 size-4 shrink-0 rounded-full bg-current ring-current ring-offset-surface transition-transform group-data-[pressed]:scale-125 group-data-[pressed]:ring-2 group-data-[pressed]:ring-offset-2 motion-reduce:transition-none',
  {
    variants: {
      variant: {
        danger: 'text-danger',
        success: 'text-success',
        warning: 'text-warning',
      },
    },
  },
)

export { scaleDotStyles, scaleItemStyles }
