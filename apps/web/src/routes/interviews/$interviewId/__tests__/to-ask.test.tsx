import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen, within } from '@testing-library/react'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

async function openInterview(): Promise<void> {
  const node = { createdAt: 1, groupId: 'deck' }
  questionGroupCollection.insert({ createdAt: 1, id: 'deck', name: 'System design' })
  nodeCollection.insert({ ...node, id: 'eviction', text: 'Eviction?' })
  nodeCollection.insert({ ...node, createdAt: 2, id: 'ttl', mustAsk: true, text: 'TTL?' })
  interviewCollection.insert({
    createdAt: 1,
    date: '2026-03-14',
    deckId: 'deck',
    id: 'interview',
    intervieweeName: 'Ada',
  })
  const history = createMemoryHistory({
    initialEntries: ['/interviews/interview?view=list&node=eviction'],
  })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
}

describe('questions to ask', () => {
  it('gathers the must-asks and the pins, and counts the rated ones', async () => {
    expect.hasAssertions()

    await openInterview()
    const user = userEvent.setup()
    await user.click(await screen.findByRole('tab', { name: 'À poser 0/1' }))
    await user.click(await screen.findByRole('button', { name: 'Épingler' }))
    await user.click(await screen.findByRole('button', { name: 'Bonne' }))

    await expect(screen.findByRole('tab', { name: 'À poser 1/2' })).resolves.toBeVisible()

    const list = within(screen.getByRole('list', { name: 'Questions à poser' }))
    await user.click(list.getByRole('link', { name: /TTL\?/u }))

    await expect(screen.findByRole('heading', { level: 2, name: 'TTL?' })).resolves.toBeVisible()
  })
})
