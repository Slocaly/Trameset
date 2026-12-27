import { render, screen } from '@testing-library/react'
import { GroupCanvas } from './GroupCanvas.tsx'
import { questionCollection } from '#src/db/question.collection.ts'

describe('group canvas', () => {
  it('shows the group as the root with its questions as branches', async () => {
    expect.hasAssertions()

    const group = { id: 'group-1', name: 'System design' }
    questionCollection.insert({
      createdAt: 1,
      groupId: group.id,
      id: 'question-1',
      position: { x: 288, y: 0 },
      side: 'right',
      text: 'How would you scale a chat app?',
    })
    questionCollection.insert({
      createdAt: 2,
      groupId: group.id,
      id: 'question-2',
      parentId: 'question-1',
      position: { x: 576, y: 0 },
      side: 'right',
      text: 'Where would you cache?',
    })
    render(<GroupCanvas group={group} />)

    await expect(screen.findByRole('heading', { name: 'System design' })).resolves.toBeVisible()
    await expect(
      screen.findByRole('heading', { name: 'How would you scale a chat app?' }),
    ).resolves.toBeVisible()
    await expect(
      screen.findByRole('heading', { name: 'Where would you cache?' }),
    ).resolves.toBeVisible()
  })
})
