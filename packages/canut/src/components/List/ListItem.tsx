import type { HTMLAttributes, ReactElement } from 'react'
import { listItemDescriptionStyles, listItemStyles } from './ListItem.styles.ts'
import { useRender } from '@base-ui/react/use-render'

export type ListItemProps = Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> & {
  readonly as?: ReactElement | undefined
  readonly description?: string | undefined
}

export function ListItem({ as, children, description, ...props }: ListItemProps): ReactElement {
  const content = (
    <>
      <span>{children}</span>
      {description !== undefined && (
        <span className={listItemDescriptionStyles}>{description}</span>
      )}
    </>
  )
  const action = useRender({
    defaultTagName: 'button',
    props: {
      type: as ? undefined : 'button',
      ...props,
      children: content,
      className: listItemStyles,
    },
    render: as,
  })

  return <li>{action}</li>
}
