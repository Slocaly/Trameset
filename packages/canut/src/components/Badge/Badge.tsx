import type { ReactElement, ReactNode } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { badgeStyles } from './Badge.styles.ts'

export type BadgeProps = VariantProps<typeof badgeStyles> & { readonly children: ReactNode }

export function Badge({ children, variant }: BadgeProps): ReactElement {
  return <span className={badgeStyles({ variant })}>{children}</span>
}
