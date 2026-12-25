import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db'

export interface Group {
  readonly createdAt: number
  readonly id: string
  readonly name: string
}

export const groupCollection = createCollection(
  localStorageCollectionOptions<Group>({
    getKey: (group) => group.id,
    storageKey: 'trameset:groups',
  }),
)
