import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'

interface GroupListItemProps {
  readonly name: string
}

export function GroupListItem({ name }: GroupListItemProps): JSX.Element {
  return (
    <li>
      <Card>
        <CardTitle level="h2">{name}</CardTitle>
      </Card>
    </li>
  )
}
