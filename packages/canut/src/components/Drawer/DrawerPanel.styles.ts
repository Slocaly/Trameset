import { cva } from 'class-variance-authority'

const drawerPanelStyles = cva(
  'relative flex max-h-[85dvh] w-full max-w-2xl translate-y-[var(--drawer-swipe-movement-y)] flex-col rounded-t-lg border border-line bg-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-fg shadow-lg outline-none transition-transform duration-200 ease-out data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full data-[swiping]:transition-none motion-reduce:transition-none md:max-h-none md:w-80 md:translate-x-[var(--drawer-swipe-movement-x)] md:translate-y-0 md:rounded-none md:border-y-0 md:data-[ending-style]:translate-y-0 md:data-[starting-style]:translate-y-0',
  {
    variants: {
      side: {
        left: 'md:border-l-0 md:data-[ending-style]:-translate-x-full md:data-[starting-style]:-translate-x-full',
        right:
          'md:border-r-0 md:data-[ending-style]:translate-x-full md:data-[starting-style]:translate-x-full',
      },
    },
  },
)

const drawerTitleStyles = 'pr-10 text-lg font-semibold text-fg'

const drawerContentStyles = '-mx-1 mt-3 min-h-0 overflow-y-auto overscroll-contain p-1'

export { drawerContentStyles, drawerPanelStyles, drawerTitleStyles }
