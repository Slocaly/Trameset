import { unfoldedNodeCollection } from '#src/routes/interviews/$interviewId/-db/unfolded-node.collection.ts'

function foldEverything(): void {
  for (const id of unfoldedNodeCollection.keys()) {
    unfoldedNodeCollection.delete(id)
  }
}

export { foldEverything }
