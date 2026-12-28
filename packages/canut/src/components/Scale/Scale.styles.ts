import { cva } from 'class-variance-authority'

const scaleStyles = cva('group/scale isolate', {
  defaultVariants: { variant: 'vertical' },
  variants: {
    variant: {
      horizontal: 'grid w-full auto-cols-fr grid-flow-col gap-2',
      vertical: 'flex w-fit flex-col',
    },
  },
})

export { scaleStyles }
