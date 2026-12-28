import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'

interface GroupListItemProps {
  readonly id: string
  readonly name: string
}

export function GroupListItem({ id, name }: GroupListItemProps): JSX.Element {
  const groupLink = <Link params={{ groupId: id }} to="/questions/$groupId" />

  return (
    <li>
      <Card as={groupLink}>
        <CardTitle level="h2">{name}</CardTitle>
      </Card>
    </li>
  )
}
