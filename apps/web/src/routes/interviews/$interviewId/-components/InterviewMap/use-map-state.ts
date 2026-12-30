import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { Node } from '@xyflow/react'
import { useState } from 'react'

interface MapState {
  readonly closeReview: () => void
  readonly cloudsShown: boolean
  readonly review: (_event: unknown, node: Node<MindmapLabel>) => void
  readonly reviewed: Node<MindmapLabel> | undefined
  readonly toggleClouds: () => void
}

function useMapState(onSelect: (nodeId: string) => void): MapState {
  const [reviewed, setReviewed] = useState<Node<MindmapLabel>>()
  const [cloudsShown, setCloudsShown] = useState(false)

  const toggleClouds = (): void => {
    setCloudsShown((shown) => !shown)
  }

  const review = (_event: unknown, node: Node<MindmapLabel>): void => {
    onSelect(node.id)

    if (node.type === 'question') {
      setReviewed(node)
    }
  }

  const closeReview = (): void => {
    setReviewed(undefined)
  }

  return { closeReview, cloudsShown, review, reviewed, toggleClouds }
}

export { useMapState }
