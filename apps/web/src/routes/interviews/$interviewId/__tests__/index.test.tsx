import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen, within } from '@testing-library/react'
import { foldEverything } from './fold-everything.ts'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

const CACHING = { name: 'Caching' }
const FOLLOW_UPS = { name: 'Relances de How does eviction work?' }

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
    expectedAnswer: 'The oldest entry leaves first',
    groupId: 'deck-1',
    id: 'eviction',
    parentId: 'caching',
    text: 'How does eviction work?',
  })
  nodeCollection.insert({
    createdAt: 3,
    groupId: 'deck-1',
    id: 'lru',
    parentId: 'eviction',
    text: 'What is LRU?',
  })
  interviewCollection.insert({
    createdAt: 1,
    date: '2026-03-14',
    deckId: 'deck-1',
    id: 'interview-1',
    intervieweeName: 'Ada',
  })
}

async function openUnfoldedInterview(): Promise<void> {
  seedInterview()
  await renderAt('/interviews/interview-1?view=map')
  await userEvent.click(await screen.findByRole('button', CACHING))
}

async function findToolbar(): Promise<HTMLElement> {
  const toolbars = await screen.findAllByRole('toolbar', { name: "Actions de l'entretien" })

  return toolbars.at(0) ?? document.body
}

describe('interview page', () => {
  beforeEach(foldEverything)

  it('opens on the root when an interview is chosen from the list', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews')

    await userEvent.click(await screen.findByRole('link', { name: /Ada/u }))

    await expect(screen.findByRole('heading', { name: 'System design' })).resolves.toBeVisible()
    await expect(screen.findByRole('link', { name: /Caching/u })).resolves.toBeVisible()
    expect(screen.queryByRole('region', { name: 'Plan du deck' })).toBeNull()
  })

  it('says when the interview does not exist', async () => {
    expect.hasAssertions()

    await renderAt('/interviews/unknown')

    await expect(screen.findByText('Entretien introuvable')).resolves.toBeVisible()
  })
})

async function openReview(user: ReturnType<typeof userEvent.setup>): Promise<HTMLElement> {
  const question = { name: 'How does eviction work?' }
  await user.click(await screen.findByRole('button', question))

  return screen.findByRole('dialog', question)
}

async function takeNotes(user: ReturnType<typeof userEvent.setup>): Promise<void> {
  const dialog = await openReview(user)
  await user.click(await within(dialog).findByRole('button', { name: 'Réponse attendue' }))

  await expect(within(dialog).findByText('The oldest entry leaves first')).resolves.toBeVisible()

  await user.type(within(dialog).getByRole('textbox', { name: 'Note' }), 'Mentions LRU')
  await user.click(within(dialog).getByRole('button', { name: 'Épingler' }))
  await user.click(within(dialog).getByRole('button', { name: 'Close' }))
}

describe('question review', () => {
  beforeEach(foldEverything)

  it('rates a question in a drawer and shows the rating on the map', async () => {
    expect.hasAssertions()

    await openUnfoldedInterview()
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

  it('shows the expected answer on demand and keeps the note and the pin', async () => {
    expect.hasAssertions()

    await openUnfoldedInterview()
    const user = userEvent.setup()
    await takeNotes(user)
    const dialog = await openReview(user)

    expect(within(dialog).getByRole('textbox', { name: 'Note' })).toHaveProperty(
      'value',
      'Mentions LRU',
    )
    expect(within(dialog).getByRole('button', { name: 'Épingler', pressed: true })).toBeVisible()
  })

  it('is not offered on a group', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?view=map')

    await userEvent.click(await screen.findByRole('button', { name: 'Caching' }))

    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('deck unfolding', () => {
  beforeEach(foldEverything)

  it('shows only the direct children of the deck at first', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?view=map')

    await expect(screen.findByRole('button', CACHING)).resolves.toBeVisible()
    expect(screen.queryByText('How does eviction work?')).toBeNull()
  })

  it('unfolds one level at a time without opening the review', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?view=map')
    await userEvent.click(await screen.findByRole('button', CACHING))

    expect(screen.queryByText('What is LRU?')).toBeNull()

    await userEvent.click(screen.getByRole('button', FOLLOW_UPS))

    await expect(screen.findByText('What is LRU?')).resolves.toBeVisible()
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('folds a whole branch back', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?view=map')
    await userEvent.click(await screen.findByRole('button', CACHING))
    await userEvent.click(screen.getByRole('button', FOLLOW_UPS))
    await userEvent.click(screen.getByRole('button', CACHING))

    expect(screen.queryByText('How does eviction work?')).toBeNull()
    expect(screen.queryByText('What is LRU?')).toBeNull()
  })
})

describe('interview toolbar', () => {
  beforeEach(foldEverything)

  it('shows the clouds on demand and hides them again', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?view=map')
    const user = userEvent.setup()
    const actions = within(await findToolbar())

    await user.click(actions.getByRole('button', { name: 'Afficher les nuages' }))
    await user.click(actions.getByRole('button', { name: 'Masquer les nuages' }))

    expect(actions.getByRole('button', { name: 'Afficher les nuages' })).toBeVisible()
    expect(actions.getByRole('button', { name: 'Recentrer la carte' })).toBeVisible()
  })
})

async function openFinishDialog(user: ReturnType<typeof userEvent.setup>): Promise<HTMLElement> {
  seedInterview()
  interviewCollection.insert({
    createdAt: 2,
    date: '2026-03-15',
    deckId: 'deck-1',
    id: 'interview-2',
    intervieweeName: 'Grace',
  })
  await renderAt('/interviews/interview-2?view=map')
  await user.click(await screen.findByRole('button', { name: "Terminer l'entretien" }))

  return screen.findByRole('dialog', { name: 'Terminer cet entretien ?' })
}

describe('finishing an interview', () => {
  beforeEach(foldEverything)

  it('goes back to the list, where it shows as finished, once confirmed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const dialog = await openFinishDialog(user)

    await user.click(within(dialog).getByRole('button', { name: 'Terminer' }))

    await expect(screen.findByRole('link', { name: /Grace.*Terminé/u })).resolves.toBeVisible()
  })
})

describe('switching views', () => {
  beforeEach(foldEverything)

  it('keeps the current question, unfolded on the map, and back', async () => {
    expect.hasAssertions()

    seedInterview()
    await renderAt('/interviews/interview-1?node=lru')
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Mindmap' }))

    await expect(screen.findByRole('button', { name: 'What is LRU?' })).resolves.toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Liste' }))

    await expect(
      screen.findByRole('heading', { level: 2, name: 'What is LRU?' }),
    ).resolves.toBeVisible()
  })

  it('opens in the list the node last chosen on the map', async () => {
    expect.hasAssertions()

    await openUnfoldedInterview()
    const user = userEvent.setup()
    const dialog = await openReview(user)
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    await user.click(screen.getByRole('button', { name: 'Liste' }))

    await expect(
      screen.findByRole('heading', { level: 2, name: 'How does eviction work?' }),
    ).resolves.toBeVisible()
  })
})
