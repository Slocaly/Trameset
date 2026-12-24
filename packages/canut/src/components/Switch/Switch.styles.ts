const switchStyles =
  'group inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-line-strong p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-[checked]:bg-accent data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50'

const switchThumbStyles =
  'h-5 w-5 rounded-full bg-surface shadow-sm transition-[width,translate] duration-150 ease-out group-active:w-6 data-[checked]:translate-x-5 data-[checked]:group-active:translate-x-4 motion-reduce:transition-none'

const switchLabelStyles =
  'inline-flex cursor-pointer items-center gap-2 text-sm text-fg has-data-[disabled]:cursor-not-allowed has-data-[disabled]:opacity-50'

export { switchLabelStyles, switchStyles, switchThumbStyles }
