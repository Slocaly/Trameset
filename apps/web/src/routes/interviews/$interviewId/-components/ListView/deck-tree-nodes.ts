import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import type { TreeNode } from '@trameset/canut/use-tree'

interface DeckTreeRoot {
  readonly id: string
  readonly name: string
}

function deckTreeNodes(root: DeckTreeRoot, nodes: readonly NodeRecord[]): Record<string, TreeNode> {
  const entry = (id: string, name: string, childrenOf?: string): [string, TreeNode] => [
    id,
    { childIds: nodes.filter((node) => node.parentId === childrenOf).map((node) => node.id), name },
  ]

  return Object.fromEntries([
    entry(root.id, root.name),
    ...nodes.map(({ id, text }) => entry(id, text, id)),
  ])
}

export { deckTreeNodes }
export type { DeckTreeRoot }
