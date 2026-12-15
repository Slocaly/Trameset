import type { ReactNode } from 'react'
import { isValidElement } from 'react'

interface SelectItem {
  readonly label: string
  readonly value: string
}

interface ItemProps {
  readonly children?: ReactNode
  readonly value?: unknown
}

function collectSelectItems(node: ReactNode): readonly SelectItem[] {
  if (Array.isArray(node)) {
    return node.flatMap((child: ReactNode) => collectSelectItems(child))
  }

  if (!isValidElement<ItemProps>(node)) {
    return []
  }

  const { children, value } = node.props

  if (typeof value === 'string' && typeof children === 'string') {
    return [{ label: children, value }]
  }

  return collectSelectItems(children)
}

export { collectSelectItems }
