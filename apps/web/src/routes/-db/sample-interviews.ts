import type { Interview } from '#src/routes/interviews/-db/interview.collection.ts'
import type { InterviewQuestion } from '#src/routes/interviews/$interviewId/-db/interview-question.collection.ts'

type Answer = Omit<InterviewQuestion, 'id' | 'interviewId'>

interface SampleInterview extends Interview {
  readonly answers: readonly Answer[]
}

const sampleInterviews: readonly SampleInterview[] = [
  {
    answers: [
      {
        nodeId: 'sample-javascript-closure',
        note: 'Explained it with a counter.',
        rating: 'good',
      },
      { nodeId: 'sample-javascript-hoisting', rating: 'average' },
      { nodeId: 'sample-javascript-promise', pinned: true },
    ],
    createdAt: 2,
    date: '2026-12-15',
    deckId: 'sample-javascript',
    id: 'sample-interview-ongoing',
    intervieweeName: 'Camille Sample',
  },
  {
    answers: [
      { nodeId: 'sample-react-state', note: 'Clear and concrete.', rating: 'good' },
      { nodeId: 'sample-react-keys', rating: 'average' },
      { nodeId: 'sample-react-index', note: 'Did not know.', rating: 'weak' },
    ],
    createdAt: 1,
    date: '2026-12-01',
    deckId: 'sample-react',
    id: 'sample-interview-finished',
    intervieweeName: 'Robin Sample',
    status: 'finished',
  },
]

export { sampleInterviews }
