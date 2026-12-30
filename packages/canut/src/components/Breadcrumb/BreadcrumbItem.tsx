import type { HTMLAttributes, ReactElement } from 'react'
import {
  breadcrumbActionStyles,
  breadcrumbItemStyles,
  breadcrumbSeparatorStyles,
} from './BreadcrumbItem.styles.ts'
import { useRender } from '@base-ui/react/use-render'

function scrollToEnd(item: HTMLLIElement | null): void {
  const list = item?.parentElement

  if (list) {
    list.scrollLeft = list.scrollWidth
  }
}

export type BreadcrumbItemProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> & {
  readonly as?: ReactElement | undefined
}

export function BreadcrumbItem({ as, ...props }: BreadcrumbItemProps): ReactElement {
  const action = useRender({
    defaultTagName: 'button',
    props: {
      type: as ? undefined : 'button',
      ...props,
      className: breadcrumbActionStyles,
    },
    render: as,
  })

  return (
    <li
      className={breadcrumbItemStyles}
      ref={props['aria-current'] === undefined ? undefined : scrollToEnd}
    >
      <svg aria-hidden="true" className={breadcrumbSeparatorStyles} viewBox="0 0 16 16">
        <path d="M6 4l4 4-4 4" />
      </svg>
      {action}
    </li>
  )
}
