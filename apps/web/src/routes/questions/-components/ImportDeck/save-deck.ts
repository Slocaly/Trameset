import type { DeckFile } from '#src/routes/questions/-db/deck-file.schema.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'

function withNewIds(deck: DeckFile, isTaken: (id: string) => boolean): DeckFile {
  const ids = new Map(
    deck.nodes.filter(({ id }) => isTaken(id)).map(({ id }) => [id, crypto.randomUUID()]),
  )

  return {
    ...deck,
    nodes: deck.nodes.map((node) => ({
      ...node,
      id: ids.get(node.id) ?? node.id,
      parentId: node.parentId === undefined ? undefined : (ids.get(node.parentId) ?? node.parentId),
    })),
  }
}

function copyDeck(deck: DeckFile, name: string): DeckFile {
  return withNewIds(
    { ...deck, group: { ...deck.group, id: crypto.randomUUID(), name } },
    () => true,
  )
}

function saveDeck(deck: DeckFile): void {
  const { id: groupId, name } = deck.group
  const replaced = nodeCollection.toArray.filter((node) => node.groupId === groupId)

  if (replaced.length > 0) {
    nodeCollection.delete(replaced.map((node) => node.id))
  }

  if (questionGroupCollection.has(groupId)) {
    questionGroupCollection.update(groupId, (group) => {
      Object.assign(group, { name })
    })
  } else {
    questionGroupCollection.insert(deck.group)
  }

  for (const node of withNewIds(deck, (id) => nodeCollection.has(id)).nodes) {
    nodeCollection.insert({ ...node, groupId })
  }
}

export { copyDeck, saveDeck }
