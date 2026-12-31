import { cva } from 'class-variance-authority'

const drawerBackdropStyles =
  'fixed inset-0 bg-scrim transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none'

const drawerViewportStyles = cva('fixed inset-0 flex items-end justify-center md:items-stretch', {
  variants: { side: { left: 'md:justify-start', right: 'md:justify-end' } },
})

export { drawerBackdropStyles, drawerViewportStyles }
