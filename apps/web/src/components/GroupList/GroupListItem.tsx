import { Card } from '@trameset/canut/card'
import { CardTitle } from '@trameset/canut/card-title'
import type { JSX } from 'react'
import { createElement } from 'react'

interface GroupListItemProps {
  readonly name: string
}

const listItem = createElement('li')

export function GroupListItem({ name }: GroupListItemProps): JSX.Element {
  return (
    <Card as={listItem}>
      <CardTitle level="h2">{name}</CardTitle>
    </Card>
  )
}
