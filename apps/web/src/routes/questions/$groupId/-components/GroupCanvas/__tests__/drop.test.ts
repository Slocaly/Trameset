import { dropFromPointer } from '#src/routes/questions/$groupId/-components/GroupCanvas/drop.ts'

const group = { id: 'group-1', name: 'System design' }
const source = { id: 'group-1', label: 'System design' }

describe('dropping a question on the canvas', () => {
  it('centres the new question on the pointer', () => {
    expect.hasAssertions()

    const dropped = dropFromPointer(group, source, { x: 612, y: 36 })

    expect(dropped.position).toStrictEqual({ x: 500, y: 0 })
  })

  it('attaches to the question it was dragged from, not to the group', () => {
    expect.hasAssertions()

    const question = { id: 'question-1', label: 'Caching' }

    expect(dropFromPointer(group, question, { x: 900, y: 0 }).parentId).toBe('question-1')
    expect(dropFromPointer(group, source, { x: 900, y: 0 }).parentId).toBeUndefined()
  })
})
