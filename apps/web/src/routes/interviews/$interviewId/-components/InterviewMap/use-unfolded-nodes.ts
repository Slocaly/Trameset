import { useState } from 'react'

interface UnfoldedNodes {
  readonly toggle: (id: string) => void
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

  return { toggle, unfolded }
}

export { useUnfoldedNodes }
