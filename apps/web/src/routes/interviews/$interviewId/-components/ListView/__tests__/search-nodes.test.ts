import { searchNodes } from '#src/routes/interviews/$interviewId/-components/ListView/search-nodes.ts'

const node = { createdAt: 1, groupId: 'deck' }
const nodes = [
  { ...node, id: 'events', text: 'Évènements' },
  { ...node, id: 'order', parentId: 'events', text: 'Ordre des MESSAGES ?' },
  { ...node, id: 'cache', text: 'Cache' },
]

function ids(query: string): string[] {
  return searchNodes(nodes, query).map(({ id }) => id)
}

describe('deck search', () => {
  it('ignores accents and case', () => {
    expect.hasAssertions()

    expect(ids('evene')).toStrictEqual(['events'])
    expect(ids('méssages')).toStrictEqual(['events', 'order'])
  })

  it('keeps everything when nothing is typed, and nothing when nothing matches', () => {
    expect.hasAssertions()

    expect(ids('  ')).toStrictEqual(['events', 'order', 'cache'])
    expect(ids('queue')).toStrictEqual([])
  })
})
