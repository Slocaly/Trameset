import { cva } from 'class-variance-authority'

const toastViewportStyles =
  'fixed right-4 bottom-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2 outline-none'

const toastStyles = cva(
  'relative rounded-lg border bg-surface p-3 pr-10 text-fg shadow-md transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0',
  {
    defaultVariants: { variant: 'default' },
    variants: {
      variant: {
        danger: 'border-danger',
        default: 'border-line',
        success: 'border-success',
      },
    },
  },
)

const toastTitleStyles = 'text-sm font-semibold text-fg'

const toastDescriptionStyles = 'mt-1 text-sm text-fg-muted'

const toastCloseStyles =
  'absolute top-2 right-2 inline-flex size-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const toastCloseIconStyles = 'size-3 fill-none stroke-current stroke-2'

export {
  toastCloseIconStyles,
  toastCloseStyles,
  toastDescriptionStyles,
  toastStyles,
  toastTitleStyles,
  toastViewportStyles,
}
