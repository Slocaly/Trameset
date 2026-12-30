import type { HTMLAttributes, ReactElement, Ref } from 'react'
import { treeStyles } from './Tree.styles.ts'

export type TreeProps = Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> & {
  readonly ref?: Ref<HTMLDivElement> | undefined
}

export function Tree(props: TreeProps): ReactElement {
  return <div role="tree" {...props} className={treeStyles} />
}
