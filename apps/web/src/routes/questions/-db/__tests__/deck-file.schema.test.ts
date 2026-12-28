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
