import type { HTMLAttributes, ReactElement } from 'react'
import { chipItemStyles, chipLabelStyles, chipStyles } from './Chip.styles.ts'
import { useRender } from '@base-ui/react/use-render'

const HALF = 2

function scrollToCenter(item: HTMLLIElement | null): void {
  const row = item?.parentElement

  if (item && row) {
    row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / HALF
  }
}

export type ChipProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> & {
  readonly as?: ReactElement | undefined
}

export function Chip({ as, children, ...props }: ChipProps): ReactElement {
  const label = <span className={chipLabelStyles}>{children}</span>
  const action = useRender({
    defaultTagName: 'button',
    props: {
      type: as ? undefined : 'button',
      ...props,
      children: label,
      className: chipStyles,
    },
    render: as,
  })

  return (
    <li
      className={chipItemStyles}
      ref={props['aria-current'] === undefined ? undefined : scrollToCenter}
    >
      {action}
    </li>
  )
}
