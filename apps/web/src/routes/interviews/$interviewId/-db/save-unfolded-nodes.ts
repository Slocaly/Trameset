import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'

function saveUnfoldedNodes(interviewId: string, nodeIds: ReadonlySet<string>): void {
  interviewCollection.update(interviewId, (interview) => {
    interview.unfoldedNodeIds = [...nodeIds]
  })
}

function unfoldNodes(interviewId: string, nodeIds: readonly string[]): void {
  const interview = interviewCollection.get(interviewId)

  if (interview) {
    saveUnfoldedNodes(interviewId, new Set([...(interview.unfoldedNodeIds ?? []), ...nodeIds]))
  }
}

export { saveUnfoldedNodes, unfoldNodes }
