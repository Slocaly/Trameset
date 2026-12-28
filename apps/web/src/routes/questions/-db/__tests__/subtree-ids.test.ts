import { subtreeIds } from '#src/routes/questions/-db/subtree-ids.ts'

function question(id: string, parentId?: string): Parameters<typeof subtreeIds>[0][number] {
  return { id, parentId }
}

describe('subtree of a question', () => {
  it('holds the question and all its descendants, not its siblings or ancestors', () => {
    expect.hasAssertions()

    const questions = [
      question('a'),
      question('b', 'a'),
      question('c', 'b'),
      question('d', 'a'),
      question('e'),
    ]

    expect(subtreeIds(questions, 'b').toSorted()).toStrictEqual(['b', 'c'])
    expect(subtreeIds(questions, 'a').toSorted()).toStrictEqual(['a', 'b', 'c', 'd'])
  })
})
