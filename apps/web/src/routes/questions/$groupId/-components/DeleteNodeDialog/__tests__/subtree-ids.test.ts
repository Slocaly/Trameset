import { subtreeIds } from '#src/routes/questions/$groupId/-components/DeleteNodeDialog/subtree-ids.ts'

function question(id: string, parentId?: string): Parameters<typeof subtreeIds>[0][number] {
  return {
    createdAt: 0,
    groupId: 'group-1',
    id,
    parentId,
    position: { x: 0, y: 0 },
    text: id,
  }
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
