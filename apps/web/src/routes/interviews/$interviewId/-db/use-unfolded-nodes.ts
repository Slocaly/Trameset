import { saveUnfoldedNodes, unfoldNodes } from './save-unfolded-nodes.ts'
import type { Interview } from '#src/routes/interviews/-db/interview.collection.ts'

interface UnfoldedNodes {
  readonly change: (unfolded: ReadonlySet<string>) => void
  readonly toggle: (id: string) => void
  readonly unfold: (ids: readonly string[]) => void
  readonly unfolded: ReadonlySet<string>
}

function useUnfoldedNodes({ id: interviewId, unfoldedNodeIds }: Interview): UnfoldedNodes {
  const unfolded = new Set(unfoldedNodeIds)

  const change = (next: ReadonlySet<string>): void => {
    saveUnfoldedNodes(interviewId, next)
  }

  const toggle = (id: string): void => {
    const next = new Set(unfolded)

    if (!next.delete(id)) {
      next.add(id)
    }

    change(next)
  }

  const unfold = (ids: readonly string[]): void => {
    unfoldNodes(interviewId, ids)
  }

  return { change, toggle, unfold, unfolded }
}

export { useUnfoldedNodes }
export type { UnfoldedNodes }
