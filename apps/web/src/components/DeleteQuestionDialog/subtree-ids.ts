import type { Question } from '#src/db/question.collection.ts'

function subtreeIds(questions: readonly Question[], rootId: string): string[] {
  const children = questions.filter((question) => question.parentId === rootId)

  return [rootId, ...children.flatMap((child) => subtreeIds(questions, child.id))]
}

export { subtreeIds }
