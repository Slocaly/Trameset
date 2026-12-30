import { and, eq, isUndefined, or, useLiveQuery } from '@tanstack/react-db'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'

function useSiblingQuestions({ groupId, parentId }: NodeRecord): readonly NodeRecord[] {
  const { data: siblings } = useLiveQuery((query) =>
    query
      .from({ node: nodeCollection })
      .where(({ node }) =>
        and(
          eq(node.groupId, groupId),
          parentId === undefined ? isUndefined(node.parentId) : eq(node.parentId, parentId),
          or(isUndefined(node.kind), eq(node.kind, 'question')),
        ),
      )
      .orderBy(({ node }) => node.createdAt, 'asc'),
  )

  return siblings
}

export { useSiblingQuestions }
