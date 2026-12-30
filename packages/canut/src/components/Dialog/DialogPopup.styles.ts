const dialogBackdropStyles =
  'fixed inset-0 bg-scrim transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none'

const dialogPopupStyles =
  'fixed top-1/2 left-1/2 flex max-h-[calc(100dvh-2rem)] flex-col w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-line bg-surface p-6 text-fg shadow-lg outline-none transition-[opacity,scale] duration-200 ease-out data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 motion-reduce:transition-none'

const dialogTitleStyles = 'pr-8 text-lg font-semibold text-fg'

const dialogDescriptionStyles = 'mt-1 text-sm text-fg-muted'

const dialogContentStyles = '-mx-1 mt-3 -mb-1 min-h-0 overflow-y-auto p-1'

export {
  dialogBackdropStyles,
  dialogContentStyles,
  dialogDescriptionStyles,
  dialogPopupStyles,
  dialogTitleStyles,
}
