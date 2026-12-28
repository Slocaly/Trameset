import { ChevronDown, ChevronRight } from 'lucide-react'
import type { JSX } from 'react'

export function UnfoldIcon({ isUnfolded }: { readonly isUnfolded: boolean }): JSX.Element {
  const Chevron = isUnfolded ? ChevronDown : ChevronRight

  return (
    <span aria-hidden className="shrink-0 text-fg-muted">
      <Chevron size={16} />
    </span>
  )
}
