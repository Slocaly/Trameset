const tabListStyles = 'relative grid w-fit auto-cols-fr grid-flow-col border-b border-line'

const tabIndicatorStyles =
  'pointer-events-none absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-accent transition-[translate,width] duration-200 ease-out motion-reduce:transition-none'

export { tabIndicatorStyles, tabListStyles }
