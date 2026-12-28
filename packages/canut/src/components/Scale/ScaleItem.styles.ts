import { cva } from 'class-variance-authority'

const scaleItemStyles = cva(
  'group relative flex cursor-pointer items-center rounded-md text-sm text-fg-muted transition-colors group-data-[orientation=horizontal]/scale:flex-col group-data-[orientation=horizontal]/scale:gap-2 group-data-[orientation=horizontal]/scale:border group-data-[orientation=horizontal]/scale:border-line group-data-[orientation=horizontal]/scale:bg-surface group-data-[orientation=horizontal]/scale:px-3 group-data-[orientation=horizontal]/scale:py-3 group-data-[orientation=vertical]/scale:h-10 group-data-[orientation=vertical]/scale:gap-3 group-data-[orientation=vertical]/scale:px-2 group-data-[orientation=vertical]/scale:not-first:before:absolute group-data-[orientation=vertical]/scale:not-first:before:bottom-1/2 group-data-[orientation=vertical]/scale:not-first:before:left-3.75 group-data-[orientation=vertical]/scale:not-first:before:h-full group-data-[orientation=vertical]/scale:not-first:before:w-0.5 group-data-[orientation=vertical]/scale:not-first:before:bg-line-strong hover:text-fg focus-visible:outline-2 focus-visible:outline-accent data-[pressed]:font-semibold data-[pressed]:text-fg data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 motion-reduce:transition-none',
  {
    variants: {
      variant: {
        danger:
          'group-data-[orientation=horizontal]/scale:data-[pressed]:border-danger group-data-[orientation=horizontal]/scale:data-[pressed]:inset-ring group-data-[orientation=horizontal]/scale:data-[pressed]:inset-ring-danger',
        success:
          'group-data-[orientation=horizontal]/scale:data-[pressed]:border-success group-data-[orientation=horizontal]/scale:data-[pressed]:inset-ring group-data-[orientation=horizontal]/scale:data-[pressed]:inset-ring-success',
        warning:
          'group-data-[orientation=horizontal]/scale:data-[pressed]:border-warning group-data-[orientation=horizontal]/scale:data-[pressed]:inset-ring group-data-[orientation=horizontal]/scale:data-[pressed]:inset-ring-warning',
      },
    },
  },
)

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
