import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen, within } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

function seed(): void {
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
}

async function openInterview(): Promise<void> {
  if (!questionGroupCollection.has('deck')) {
    seed()
  }

  const history = createMemoryHistory({
    initialEntries: ['/interviews/interview?view=list&node=eviction'],
  })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
}

async function pinAndRate(user: UserEvent): Promise<void> {
  await user.click(await screen.findByRole('button', { name: 'Épingler' }))
  await user.click(await screen.findByRole('button', { name: 'Bonne' }))
}

describe('questions to ask', () => {
  it('gathers the must-asks and the pins, and counts what is left', async () => {
    expect.hasAssertions()

    await openInterview()
    const user = userEvent.setup()
    await user.click(await screen.findByRole('tab', { name: 'À poser 1' }))
    await pinAndRate(user)

    await expect(screen.findByText('1 posée sur 2')).resolves.toBeVisible()
    expect(screen.getByRole('tab', { name: 'À poser 1' })).toBeVisible()

    const list = within(screen.getByRole('list', { name: 'Questions à poser' }))
    await user.click(list.getByRole('link', { name: /TTL\?/u }))

    await expect(screen.findByRole('heading', { level: 2, name: 'TTL?' })).resolves.toBeVisible()
  })
})

describe('interview report', () => {
  it('lists the answered questions with their rating and note', async () => {
    expect.hasAssertions()

    await openInterview()
    const user = userEvent.setup()
    await user.type(await screen.findByRole('textbox', { name: 'Note' }), 'Knows LRU')
    await user.click(screen.getByRole('button', { name: 'Faible' }))
    await user.click(screen.getByRole('tab', { name: 'Bilan' }))

    const list = within(await screen.findByRole('list', { name: 'Questions répondues' }))

    await expect(
      list.findByRole('link', { name: /Eviction\?.*Faible.*Knows LRU/u }),
    ).resolves.toBeVisible()
    expect(list.queryByRole('link', { name: /TTL/u })).toBeNull()
  })
})
