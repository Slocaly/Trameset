import { deckFileSchema } from '#src/routes/questions/-db/deck-file.schema.ts'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { interviewQuestionCollection } from '#src/routes/interviews/$interviewId/-db/interview-question.collection.ts'
import javascriptDeck from '#decks/javascript.trameset?raw'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import reactDeck from '#decks/react.trameset?raw'
import { sampleInterviews } from './sample-interviews.ts'
import { saveDeck } from '#src/routes/questions/-components/ImportDeck/save-deck.ts'
import { saveInterviewQuestion } from '#src/routes/interviews/$interviewId/-db/save-interview-question.ts'

function removeInterview(interviewId: string): void {
  const answers = interviewQuestionCollection.toArray.filter(
    (answer) => answer.interviewId === interviewId,
  )

  if (answers.length > 0) {
    interviewQuestionCollection.delete(answers.map((answer) => answer.id))
  }

  if (interviewCollection.has(interviewId)) {
    interviewCollection.delete(interviewId)
  }
}

async function seedApp(): Promise<void> {
  await Promise.all([
    interviewCollection.preload(),
    interviewQuestionCollection.preload(),
    nodeCollection.preload(),
    questionGroupCollection.preload(),
  ])

  for (const deck of [javascriptDeck, reactDeck]) {
    saveDeck(deckFileSchema.parse(JSON.parse(deck)))
  }

  for (const { answers, ...interview } of sampleInterviews) {
    removeInterview(interview.id)
    interviewCollection.insert(interview)

    for (const { nodeId, ...changes } of answers) {
      saveInterviewQuestion({ interviewId: interview.id, nodeId }, changes)
    }
  }
}

export { seedApp }
