import { useState } from 'react'

interface UnfoldedNodes {
  readonly change: (unfolded: ReadonlySet<string>) => void
  readonly toggle: (id: string) => void
  readonly unfold: (ids: readonly string[]) => void
  readonly unfolded: ReadonlySet<string>
}

function useUnfoldedNodes(): UnfoldedNodes {
  const [unfolded, setUnfolded] = useState<ReadonlySet<string>>(new Set<string>())

  const toggle = (id: string): void => {
    setUnfolded((current) => {
      const next = new Set(current)

      if (!next.delete(id)) {
        next.add(id)
      }

      return next
    })
  }

  const unfold = (ids: readonly string[]): void => {
    setUnfolded((current) =>
      ids.every((id) => current.has(id)) ? current : new Set([...current, ...ids]),
    )
  }

  return { change: setUnfolded, toggle, unfold, unfolded }
}

export { useUnfoldedNodes }
export type { UnfoldedNodes }
