const treeItemRowStyles = 'flex items-center gap-1'

const treeItemToggleStyles =
  'group inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-surface-muted hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent pointer-coarse:size-11'

const treeItemSpacerStyles = 'size-8 shrink-0 pointer-coarse:size-11'

const treeItemIconStyles =
  'size-4 fill-none stroke-current stroke-2 transition-transform group-data-[panel-open]:rotate-90 motion-reduce:transition-none'

const treeItemActionStyles =
  'flex min-h-8 min-w-0 flex-1 cursor-pointer items-center rounded-md px-2 py-1 text-left hover:bg-surface-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent aria-[current]:bg-accent-subtle aria-[current]:font-semibold pointer-coarse:min-h-11'

const treeItemGroupStyles = 'flex flex-col pl-4'

export {
  treeItemActionStyles,
  treeItemGroupStyles,
  treeItemIconStyles,
  treeItemRowStyles,
  treeItemSpacerStyles,
  treeItemToggleStyles,
}
