import type { HTMLAttributes, ReactElement } from 'react'
import {
  chipListItemLabelStyles,
  chipListItemStyles,
  chipListItemWrapperStyles,
} from './ChipListItem.styles.ts'
import { useRender } from '@base-ui/react/use-render'

const HALF = 2

function scrollToCenter(item: HTMLLIElement | null): void {
  const row = item?.parentElement

  if (item && row) {
    row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / HALF
  }
}

export type ChipListItemProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> & {
  readonly as?: ReactElement | undefined
}

export function ChipListItem({ as, children, ...props }: ChipListItemProps): ReactElement {
  const label = <span className={chipListItemLabelStyles}>{children}</span>
  const action = useRender({
    defaultTagName: 'button',
    props: {
      type: as ? undefined : 'button',
      ...props,
      children: label,
      className: chipListItemStyles,
    },
    render: as,
  })

  return (
    <li
      className={chipListItemWrapperStyles}
      ref={props['aria-current'] === undefined ? undefined : scrollToCenter}
    >
      {action}
    </li>
  )
}
