import { cva } from 'class-variance-authority'

const toastViewportStyles =
  'fixed bottom-4 left-1/2 z-50 w-80 max-w-[calc(100vw-2rem)] -translate-x-1/2 outline-none'

const toastStyles = cva(
  'absolute bottom-0 left-0 z-[calc(1000-var(--toast-index))] h-[var(--toast-frontmost-height,var(--toast-height))] w-full origin-bottom overflow-hidden rounded-lg border p-3 pr-10 shadow-md transition-[transform,opacity,height] duration-300 ease-out [transform:translateY(calc(var(--toast-swipe-movement-y)-var(--toast-index)*0.75rem))_scale(calc(1-var(--toast-index)*0.06))] data-[ending-style]:opacity-0 data-[expanded]:h-[var(--toast-height)] data-[expanded]:[transform:translateY(calc(var(--toast-offset-y)*-1-var(--toast-index)*0.5rem+var(--toast-swipe-movement-y)))] data-[starting-style]:[transform:translateY(150%)] motion-reduce:transition-none',
  {
    defaultVariants: { variant: 'default' },
    variants: {
      variant: {
        danger: 'border-danger bg-danger text-on-accent',
        default: 'border-line bg-surface text-fg',
        success: 'border-success bg-success text-on-accent',
      },
    },
  },
)

const toastTitleStyles = 'text-sm font-semibold'

const toastDescriptionStyles = 'mt-1 text-sm opacity-85'

const toastCloseStyles =
  'absolute top-2 right-2 inline-flex size-6 items-center justify-center rounded-md transition-colors hover:bg-current/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current'

const toastCloseIconStyles = 'size-3 fill-none stroke-current stroke-2'

export {
  toastCloseIconStyles,
  toastCloseStyles,
  toastDescriptionStyles,
  toastStyles,
  toastTitleStyles,
  toastViewportStyles,
}
