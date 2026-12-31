import type { Edge, Node } from '@xyflow/react'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { mindmapEdges, mindmapNodes } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { InterviewNodeData } from './interview-node-data.ts'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import type { UnfoldedNodes } from '#src/routes/interviews/$interviewId/-db/use-unfolded-nodes.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { shownRecords } from './shown-records.ts'
import { useAnswerRatings } from '#src/routes/interviews/$interviewId/-db/use-answer-ratings.ts'

interface InterviewGraph {
  readonly edges: Edge[]
  readonly nodes: Node<InterviewNodeData>[]
}

interface InterviewGraphSource {
  readonly deck: MindmapGroup
  readonly interviewId: string
  readonly unfolding: UnfoldedNodes
}

function useInterviewGraph({
  deck,
  interviewId,
  unfolding: { toggle, unfolded },
}: InterviewGraphSource): InterviewGraph {
  const { data: questions } = useLiveQuery((query) =>
    query
      .from({ question: nodeCollection })
      .where(({ question }) => eq(question.groupId, deck.id))
      .orderBy(({ question }) => question.createdAt, 'asc'),
  )
  const ratings = useAnswerRatings(interviewId)
  const parentIds = new Set(questions.map(({ parentId }) => parentId))
  const shownIds = new Set([deck.id, ...shownRecords(questions, unfolded).map(({ id }) => id)])
  const nodes = mindmapNodes(deck, questions)
    .filter(({ id }) => shownIds.has(id))
    .map((node) =>
      Object.assign(node, {
        data: {
          isUnfolded: parentIds.has(node.id) ? unfolded.has(node.id) : undefined,
          label: node.data.label,
          onToggle: (): void => {
            toggle(node.id)
          },
          rating: ratings.get(node.id),
        },
      }),
    )
  const edges = mindmapEdges(deck, questions).filter(({ target }) => shownIds.has(target))

  return { edges, nodes }
}

export { useInterviewGraph }
export type { InterviewGraphSource }
