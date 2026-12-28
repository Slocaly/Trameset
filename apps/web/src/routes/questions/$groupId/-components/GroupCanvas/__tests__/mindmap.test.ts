import type { NodeRecord } from '#src/routes/questions/$groupId/-db/node.collection.ts'
import { mindmapEdges } from '#src/routes/questions/$groupId/-components/GroupCanvas/mindmap.ts'

const group = { id: 'group-1', name: 'System design' }

function question(id: string, position: NodeRecord['position'], parentId?: string): NodeRecord {
  return { createdAt: 0, groupId: group.id, id, parentId, position, text: id }
}

describe('mindmap edges', () => {
  it('leave a card from the side that faces the question and enter it from the opposite side', () => {
    expect.hasAssertions()

    const edges = mindmapEdges(group, [
      question('left', { x: -400, y: 0 }),
      question('right', { x: 400, y: 0 }),
      question('above', { x: 0, y: -300 }),
      question('below', { x: 0, y: 300 }),
    ])

    expect(
      edges.map(({ sourceHandle, targetHandle }) => [sourceHandle, targetHandle]),
    ).toStrictEqual([
      ['left', 'right'],
      ['right', 'left'],
      ['top', 'bottom'],
      ['bottom', 'top'],
    ])
  })

  it('follow a question that was moved to the other side of its parent', () => {
    expect.hasAssertions()

    const [before] = mindmapEdges(group, [question('moved', { x: 400, y: 0 })])
    const [after] = mindmapEdges(group, [question('moved', { x: -400, y: 0 })])

    expect([before?.sourceHandle, after?.sourceHandle]).toStrictEqual(['right', 'left'])
  })

  it('measure the side from the parent question, not from the group', () => {
    expect.hasAssertions()

    const edges = mindmapEdges(group, [
      question('parent', { x: 400, y: 0 }),
      question('child', { x: 100, y: 0 }, 'parent'),
    ])

    expect(edges.find((edge) => edge.target === 'child')?.sourceHandle).toBe('left')
  })
})
