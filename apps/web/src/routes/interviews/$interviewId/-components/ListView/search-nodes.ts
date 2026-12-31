import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { nodePath } from './node-path.ts'

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replaceAll(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

function searchNodes(nodes: readonly NodeRecord[], query: string): readonly NodeRecord[] {
  const searched = normalize(query.trim())

  if (!searched) {
    return nodes
  }

  const found = new Set(
    nodes
      .filter(({ text }) => normalize(text).includes(searched))
      .flatMap(({ id }) => nodePath(nodes, id)),
  )

  return nodes.filter((node) => found.has(node))
}

export { searchNodes }
