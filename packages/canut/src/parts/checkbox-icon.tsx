import type { ReactElement } from 'react'

export function CheckboxIcon(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-4 fill-none stroke-current stroke-2"
      viewBox="0 0 16 16"
    >
      <path className="group-data-[indeterminate]:hidden" d="M3 8.5l3.5 3.5L13 5" />
      <path className="hidden group-data-[indeterminate]:block" d="M4 8h8" />
    </svg>
  )
}
