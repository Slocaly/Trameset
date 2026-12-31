import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'

function foldEverything(): void {
  for (const id of interviewCollection.keys()) {
    interviewCollection.update(id, (interview) => {
      interview.unfoldedNodeIds = []
    })
  }
}

export { foldEverything }
