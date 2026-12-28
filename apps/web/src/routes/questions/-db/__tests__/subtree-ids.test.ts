import { subtreeIds } from '#src/routes/questions/-db/subtree-ids.ts'

describe('subtree of a question', () => {
  it('holds the question and all its descendants, not its siblings or ancestors', () => {
    expect.hasAssertions()

    const questions = [
      { id: 'a' },
      { id: 'b', parentId: 'a' },
      { id: 'c', parentId: 'b' },
      { id: 'd', parentId: 'a' },
      { id: 'e' },
    ]

    expect(subtreeIds(questions, 'b').toSorted()).toStrictEqual(['b', 'c'])
    expect(subtreeIds(questions, 'a').toSorted()).toStrictEqual(['a', 'b', 'c', 'd'])
  })
})
