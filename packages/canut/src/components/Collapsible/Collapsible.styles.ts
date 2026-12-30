const collapsibleStyles = 'rounded-md border border-line bg-surface text-fg'

const collapsibleTriggerStyles =
  'group flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-md px-3 text-left text-sm font-medium transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent'

const collapsibleIconStyles =
  'size-4 shrink-0 fill-none stroke-current stroke-2 text-fg-muted transition-transform group-data-[panel-open]:rotate-180 motion-reduce:transition-none'

const collapsiblePanelStyles = 'px-3 pb-3 text-sm whitespace-pre-line'

export {
  collapsibleIconStyles,
  collapsiblePanelStyles,
  collapsibleStyles,
  collapsibleTriggerStyles,
}
