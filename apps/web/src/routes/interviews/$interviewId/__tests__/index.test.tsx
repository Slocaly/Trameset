import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen, within } from '@testing-library/react'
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

    const [title] = await screen.findAllByRole('heading', { name: 'System design' })

    expect(title).toBeVisible()
    expect(screen.getByRole('link', { name: 'Caching' })).toBeVisible()
  })

  it('goes down to a child and back up to its parent', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1')
    const user = userEvent.setup()

    await user.click(await screen.findByRole('link', { name: 'Caching' }))
    await user.click(await screen.findByRole('link', { name: 'How does eviction work?' }))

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
    await user.click(await screen.findByRole('link', { name: 'How does eviction work?' }))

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

describe('question review', () => {
  it('rates a question in a modal and shows the rating on the map', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1')
    const user = userEvent.setup()
    const question = { name: 'How does eviction work?' }

    await user.click(await screen.findByRole('button', question))
    const dialog = await screen.findByRole('dialog', question)
    await user.click(await within(dialog).findByRole('button', { name: 'Bonne' }))
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))

    await expect(
      screen.findByRole('button', { ...question, description: 'Bonne' }),
    ).resolves.toBeVisible()
  })

  it('is not offered on a group', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1')

    const map = await screen.findByRole('region', { name: 'Plan du deck' })

    await expect(within(map).findByRole('heading', { name: 'Caching' })).resolves.toBeVisible()
    expect(within(map).queryByRole('button', { name: 'Caching' })).toBeNull()
  })
})
