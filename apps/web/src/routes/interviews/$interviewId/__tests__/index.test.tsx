import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

async function renderAt(path: string): Promise<void> {
  const history = createMemoryHistory({ initialEntries: [path] })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
}

function seedInterview(): void {
  if (questionGroupCollection.has('deck-1')) {
    return
  }

  questionGroupCollection.insert({ createdAt: 1, id: 'deck-1', name: 'System design' })
  nodeCollection.insert({
    createdAt: 1,
    groupId: 'deck-1',
    id: 'caching',
    kind: 'group',
    text: 'Caching',
  })
  nodeCollection.insert({
    createdAt: 2,
    groupId: 'deck-1',
    id: 'eviction',
    parentId: 'caching',
    text: 'How does eviction work?',
  })
  interviewCollection.insert({
    createdAt: 1,
    date: '2026-03-14',
    deckId: 'deck-1',
    id: 'interview-1',
    intervieweeName: 'Ada',
  })
}

describe('interview page', () => {
  it('opens on the root when an interview is chosen from the list', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews')

    await userEvent.click(await screen.findByRole('link', { name: /Ada/u }))

    await expect(screen.findByRole('heading', { name: 'System design' })).resolves.toBeVisible()
    expect(screen.getByRole('link', { name: /Caching/u })).toBeVisible()
  })

  it('goes down to a child and back up to its parent', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1')
    const user = userEvent.setup()

    await user.click(await screen.findByRole('link', { name: /Caching/u }))
    await user.click(await screen.findByRole('link', { name: /eviction/u }))

    await expect(
      screen.findByRole('heading', { level: 2, name: 'How does eviction work?' }),
    ).resolves.toBeVisible()

    await user.click(screen.getByRole('link', { name: 'Remonter à Caching' }))

    await expect(screen.findByRole('heading', { level: 2, name: 'Caching' })).resolves.toBeVisible()
  })

  it('says when the interview does not exist', async () => {
    expect.hasAssertions()

    await renderAt('/interviews/unknown')

    await expect(screen.findByText('Entretien introuvable')).resolves.toBeVisible()
  })
})

describe('answer rating', () => {
  it('keeps the rating of a question until it is cleared', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?node=eviction')
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Bonne' }))
    await user.click(screen.getByRole('link', { name: 'Remonter à Caching' }))
    await user.click(await screen.findByRole('link', { name: /eviction/u }))

    const good = await screen.findByRole('button', { name: 'Bonne', pressed: true })
    await user.click(good)

    expect(screen.getByRole('button', { name: 'Bonne', pressed: false })).toBeVisible()
  })

  it('is only offered on questions', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?node=caching')

    await expect(screen.findByRole('heading', { level: 2, name: 'Caching' })).resolves.toBeVisible()
    expect(screen.queryByRole('group', { name: 'Réponse' })).toBeNull()
  })
})

describe('next nodes', () => {
  it('shows how much a group holds', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1')

    await expect(screen.findByRole('link', { name: /Caching.*1 élément/u })).resolves.toBeVisible()
  })

  it('shows how a question was answered', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?node=eviction')
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Faible' }))
    await user.click(screen.getByRole('link', { name: 'Remonter à Caching' }))

    await expect(screen.findByRole('link', { name: /eviction.*Faible/u })).resolves.toBeVisible()
  })
})
