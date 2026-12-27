import { dropFromPointer } from './drop.ts'

const group = { id: 'group-1', name: 'System design' }
const source = { id: 'group-1', label: 'System design', position: { x: 0, y: 0 } }

describe('dropping a question on the canvas', () => {
  it('centres the new question on the pointer', () => {
    expect.hasAssertions()

    const dropped = dropFromPointer(group, source, { x: 612, y: 52 })

    expect(dropped.position).toStrictEqual({ x: 500, y: 0 })
  })

  it('hangs the question from the side facing the pointer', () => {
    expect.hasAssertions()

    expect(dropFromPointer(group, source, { x: -400, y: 20 }).side).toBe('left')
    expect(dropFromPointer(group, source, { x: 400, y: 20 }).side).toBe('right')
    expect(dropFromPointer(group, source, { x: 20, y: -400 }).side).toBe('top')
    expect(dropFromPointer(group, source, { x: 20, y: 400 }).side).toBe('bottom')
  })

  it('attaches to the question it was dragged from, not to the group', () => {
    expect.hasAssertions()

    const question = { id: 'question-1', label: 'Caching', position: { x: 288, y: 0 } }

    expect(dropFromPointer(group, question, { x: 900, y: 0 }).parentId).toBe('question-1')
    expect(dropFromPointer(group, source, { x: 900, y: 0 }).parentId).toBeUndefined()
  })
})
