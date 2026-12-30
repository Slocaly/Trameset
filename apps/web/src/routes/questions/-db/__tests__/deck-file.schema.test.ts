import { deckFileSchema } from '#src/routes/questions/-db/deck-file.schema.ts'

const sampleDecks = import.meta.glob<string>('/decks/*.trameset', {
  eager: true,
  import: 'default',
  query: '?raw',
})

describe('sample decks', () => {
  it.each(Object.entries(sampleDecks))('%s can be imported', (_path, content) => {
    expect.hasAssertions()

    expect(() => deckFileSchema.parse(JSON.parse(content))).not.toThrow()
  })

  it('are found', () => {
    expect.hasAssertions()

    expect(Object.keys(sampleDecks)).not.toStrictEqual([])
  })
})

describe('deck file', () => {
  it('keeps the expected answer and the must-ask mark of a question', () => {
    expect.hasAssertions()

    const node = {
      createdAt: 1,
      expectedAnswer: 'A protocol',
      id: 'a',
      mustAsk: true,
      text: 'TCP?',
    }
    const group = { createdAt: 1, id: 'deck', name: 'Networks' }

    expect(deckFileSchema.parse({ group, nodes: [node], version: 1 }).nodes).toStrictEqual([node])
  })
})
