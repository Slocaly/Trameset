import { BottomNavItem } from '@trameset/canut/bottom-nav-item'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'
import { createElement } from 'react'

interface BottomNavigationItemProps {
  readonly icon: LucideIcon
  readonly label: string
  readonly to: NonNullable<LinkProps['to']>
}

export function BottomNavigationItem({
  icon: Icon,
  label,
  to,
}: BottomNavigationItemProps): JSX.Element {
  return (
    <BottomNavItem as={createElement(Link, { to })}>
      <Icon aria-hidden="true" size={20} />
      {label}
    </BottomNavItem>
  )
}
