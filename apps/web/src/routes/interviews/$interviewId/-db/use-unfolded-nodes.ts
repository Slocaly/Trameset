import { eq, useLiveQuery } from '@tanstack/react-db'
import { foldNode, unfoldNodes } from './unfold-nodes.ts'
import { unfoldedNodeCollection } from './unfolded-node.collection.ts'

interface UnfoldedNodes {
  readonly change: (unfolded: ReadonlySet<string>) => void
  readonly toggle: (id: string) => void
  readonly unfold: (ids: readonly string[]) => void
  readonly unfolded: ReadonlySet<string>
}

function useUnfoldedNodes(interviewId: string): UnfoldedNodes {
  const { data: records } = useLiveQuery((query) =>
    query
      .from({ unfoldedNode: unfoldedNodeCollection })
      .where(({ unfoldedNode }) => eq(unfoldedNode.interviewId, interviewId)),
  )
  const unfolded = new Set(records.map(({ nodeId }) => nodeId))

  const unfold = (ids: readonly string[]): void => {
    unfoldNodes(interviewId, ids)
  }

  const toggle = (id: string): void => {
    if (unfolded.has(id)) {
      foldNode(interviewId, id)
    } else {
      unfold([id])
    }
  }

  const change = (next: ReadonlySet<string>): void => {
    for (const id of unfolded) {
      if (!next.has(id)) {
        foldNode(interviewId, id)
      }
    }

    unfoldNodes(interviewId, next)
  }

  return { change, toggle, unfold, unfolded }
}

export { useUnfoldedNodes }
export type { UnfoldedNodes }
