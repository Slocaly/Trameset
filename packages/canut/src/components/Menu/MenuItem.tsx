import { menuDestructiveItemStyles, menuItemStyles } from './MenuItem.styles.ts'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { ReactElement } from 'react'

interface MenuAction {
  readonly destructive?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly label: string
  readonly onSelect: () => void
}

export function MenuItem({ action }: { readonly action: MenuAction }): ReactElement {
  const { destructive, disabled, label, onSelect: handleSelect } = action

  return (
    <BaseMenu.Item
      className={destructive === true ? menuDestructiveItemStyles : menuItemStyles}
      disabled={disabled}
      onClick={handleSelect}
    >
      {label}
    </BaseMenu.Item>
  )
}

export type { MenuAction }
