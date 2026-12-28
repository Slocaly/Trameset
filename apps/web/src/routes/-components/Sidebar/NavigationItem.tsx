import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'
import { SidebarItem } from '@trameset/canut/sidebar-item'
import { createElement } from 'react'

interface NavigationItemProps {
  readonly icon: LucideIcon
  readonly label: string
  readonly to: NonNullable<LinkProps['to']>
}

export function NavigationItem({ icon: Icon, label, to }: NavigationItemProps): JSX.Element {
  return (
    <SidebarItem as={createElement(Link, { to })}>
      <Icon aria-hidden="true" size={18} />
      {label}
    </SidebarItem>
  )
}
