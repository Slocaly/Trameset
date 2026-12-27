import type { JSX } from 'react'
import type { ThemePreference } from '#src/theme/theme.ts'

const PATHS = {
  dark: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z',
  light:
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  system: 'M3 5h18v11H3zM8 20h8m-4-4v4',
} as const satisfies Record<ThemePreference, string>

interface ThemeIconProps {
  readonly preference: ThemePreference
}

export function ThemeIcon({ preference }: ThemeIconProps): JSX.Element {
  return (
    <svg
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d={PATHS[preference]} />
    </svg>
  )
}
