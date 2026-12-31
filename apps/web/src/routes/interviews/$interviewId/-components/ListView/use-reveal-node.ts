import { useEffect, useEffectEvent } from 'react'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { nodePath } from './node-path.ts'

function useRevealNode(
  nodes: readonly NodeRecord[],
  nodeId: string | undefined,
  unfold: (ids: readonly string[]) => void,
): void {
  const reveal = useEffectEvent((target: string | undefined) => {
    const node = nodes.find(({ id }) => id === target)

    unfold(nodePath(nodes, node?.parentId).map(({ id }) => id))
  })

  useEffect(() => {
    reveal(nodeId)
  }, [nodeId])
}

export { useRevealNode }
