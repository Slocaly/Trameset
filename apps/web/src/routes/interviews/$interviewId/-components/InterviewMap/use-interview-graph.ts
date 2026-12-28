import type { Edge, Node } from '@xyflow/react'
import type { MindmapGroup, MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { mindmapEdges, mindmapNodes } from '#src/routes/-components/Mindmap/mindmap.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { useAnswerRatings } from '#src/routes/interviews/$interviewId/-db/use-answer-ratings.ts'

interface InterviewGraph {
  readonly edges: Edge[]
  readonly nodes: Node<MindmapLabel & { readonly rating?: string | undefined }>[]
}

function useInterviewGraph(deck: MindmapGroup, interviewId: string): InterviewGraph {
  const { data: questions } = useLiveQuery((query) =>
    query
      .from({ question: nodeCollection })
      .where(({ question }) => eq(question.groupId, deck.id))
      .orderBy(({ question }) => question.createdAt, 'asc'),
  )
  const ratings = useAnswerRatings(interviewId)
  const nodes = mindmapNodes(deck, questions).map((node) =>
    Object.assign(node, { data: { label: node.data.label, rating: ratings.get(node.id) } }),
  )
  const edges = mindmapEdges(deck, questions)

  return { edges, nodes }
}

export { useInterviewGraph }
