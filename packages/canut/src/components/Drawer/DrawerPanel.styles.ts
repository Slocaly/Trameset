const drawerPanelStyles =
  'relative flex max-h-[85dvh] w-full max-w-2xl translate-y-[var(--drawer-swipe-movement-y)] flex-col rounded-t-lg border border-line bg-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-fg shadow-lg outline-none transition-transform duration-200 ease-out data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full data-[swiping]:transition-none motion-reduce:transition-none'

const drawerTitleStyles = 'pr-10 text-lg font-semibold text-fg'

const drawerContentStyles = '-mx-1 mt-3 min-h-0 overflow-y-auto overscroll-contain p-1'

export { drawerContentStyles, drawerPanelStyles, drawerTitleStyles }
