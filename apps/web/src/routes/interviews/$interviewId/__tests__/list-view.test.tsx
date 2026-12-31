import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import { foldEverything } from './fold-everything.ts'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

function seed(): void {
  if (questionGroupCollection.has('deck')) {
    return
  }

  const node = { createdAt: 1, groupId: 'deck' }
  questionGroupCollection.insert({ createdAt: 1, id: 'deck', name: 'System design' })
  nodeCollection.insert({ ...node, id: 'caching', kind: 'group', text: 'Caching' })
  nodeCollection.insert({ ...node, id: 'eviction', parentId: 'caching', text: 'Eviction?' })
  nodeCollection.insert({ ...node, id: 'lru', parentId: 'eviction', text: 'What is LRU?' })
  nodeCollection.insert({ ...node, createdAt: 2, id: 'ttl', parentId: 'caching', text: 'TTL?' })
  interviewCollection.insert({
    createdAt: 1,
    date: '2026-03-14',
    deckId: 'deck',
    id: 'interview',
    intervieweeName: 'Ada',
  })
}

async function openList(search = ''): Promise<void> {
  seed()
  const history = createMemoryHistory({
    initialEntries: [`/interviews/interview?view=list${search}`],
  })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
}

async function follow(user: ReturnType<typeof userEvent.setup>, name: string): Promise<void> {
  const children = await screen.findByRole('list', { name: 'Contenu' })
  await user.click(within(children).getByRole('link', { name: new RegExp(name, 'u') }))
  await screen.findByRole('heading', { level: 2, name })
}

describe('list view', () => {
  beforeEach(foldEverything)

  it('goes down the tree one node at a time, with the question panel on questions', async () => {
    expect.hasAssertions()

    await openList()
    const user = userEvent.setup()
    await follow(user, 'Caching')

    expect(screen.queryByRole('textbox', { name: 'Note' })).toBeNull()

    await follow(user, 'Eviction?')

    await expect(screen.findByRole('textbox', { name: 'Note' })).resolves.toBeVisible()
    await expect(screen.findByRole('link', { name: 'What is LRU?' })).resolves.toBeVisible()
  })

  it('goes back up through the breadcrumb, which marks the current level', async () => {
    expect.hasAssertions()

    await openList('&node=lru')
    const path = within(await screen.findByRole('navigation', { name: 'Chemin' }))

    expect(path.getByRole('link', { current: 'page' }).textContent).toBe('What is LRU?')

    await userEvent.click(path.getByRole('link', { name: 'System design' }))

    await expect(
      screen.findByRole('heading', { level: 2, name: 'System design' }),
    ).resolves.toBeVisible()
  })

  it('starts at the root when the node no longer exists', async () => {
    expect.hasAssertions()

    await openList('&node=gone')

    await expect(
      screen.findByRole('heading', { level: 2, name: 'System design' }),
    ).resolves.toBeVisible()
  })
})

async function expectTitle(name: string): Promise<void> {
  await expect(screen.findByRole('heading', { level: 2, name })).resolves.toBeVisible()
}

describe('question navigation', () => {
  beforeEach(foldEverything)

  it('moves between neighbouring questions with the row and the arrow keys', async () => {
    expect.hasAssertions()

    await openList('&node=eviction')
    const user = userEvent.setup()
    const row = within(await screen.findByRole('list', { name: 'Questions voisines' }))
    await user.click(row.getByRole('link', { name: 'TTL?' }))

    await expectTitle('TTL?')

    await user.keyboard('{ArrowLeft}')

    await expectTitle('Eviction?')
  })

  it('replaces the row of neighbours one level down', async () => {
    expect.hasAssertions()

    await openList('&node=eviction')
    await userEvent.click(await screen.findByRole('link', { name: 'What is LRU?' }))
    await expectTitle('What is LRU?')

    expect(screen.queryByRole('list', { name: 'Questions voisines' })).toBeNull()
  })

  it('rates with the number keys, but not while a note is typed', async () => {
    expect.hasAssertions()

    await openList('&node=ttl')
    const user = userEvent.setup()
    await user.type(await screen.findByRole('textbox', { name: 'Note' }), '3')
    const weak = await screen.findByRole('button', { name: 'Faible' })

    expect(weak.getAttribute('aria-pressed')).toBe('false')

    await user.click(document.body)
    await user.keyboard('1')

    await expect(
      screen.findByRole('button', { name: 'Bonne', pressed: true }),
    ).resolves.toBeVisible()
  })
})

describe('keys behind a dialog', () => {
  beforeEach(foldEverything)

  it('does not rate the question behind the finish dialog', async () => {
    expect.hasAssertions()

    await openList('&node=eviction')
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: "Terminer l'entretien" }))
    await screen.findByRole('dialog')
    await user.keyboard('3')
    await user.click(screen.getByRole('button', { name: 'Annuler' }))
    const weak = await screen.findByRole('button', { name: 'Faible' })

    expect(weak.getAttribute('aria-pressed')).toBe('false')
  })
})

describe('deck tree', () => {
  beforeEach(foldEverything)

  it('reveals the current node and goes to the chosen one', async () => {
    expect.hasAssertions()

    await openList('&node=lru')
    const outline = within(await screen.findByRole('tree', { name: 'Plan' }))

    await expect(outline.findByRole('treeitem', { current: 'page' })).resolves.toBeVisible()

    await userEvent.click(outline.getByRole('treeitem', { name: 'TTL?' }))

    await expectTitle('TTL?')
  })

  it('keeps its arrow keys to itself', async () => {
    expect.hasAssertions()

    await openList('&node=eviction')
    const outline = within(await screen.findByRole('tree', { name: 'Plan' }))
    const user = userEvent.setup()
    await user.click(outline.getByRole('treeitem', { name: 'Eviction?' }))
    await user.keyboard('{ArrowRight}{ArrowRight}')

    await expectTitle('Eviction?')
  })

  it('opens in a panel that closes once a node is chosen', async () => {
    expect.hasAssertions()

    await openList('&node=eviction')
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Plan' }))
    const panel = within(await screen.findByRole('dialog', { name: 'Plan' }))
    await user.click(panel.getByRole('treeitem', { name: 'TTL?' }))

    await expectTitle('TTL?')
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })
})

describe('unfolded nodes', () => {
  beforeEach(foldEverything)

  it('stays unfolded when the interview is opened again', async () => {
    expect.hasAssertions()

    await openList('&node=eviction')
    const outline = within(await screen.findByRole('tree', { name: 'Plan' }))
    await userEvent.click(outline.getByRole('treeitem', { name: 'Eviction?' }))

    await expect(outline.findByRole('treeitem', { name: 'What is LRU?' })).resolves.toBeVisible()

    cleanup()
    await openList()
    const reopened = within(await screen.findByRole('tree', { name: 'Plan' }))

    await expect(reopened.findByRole('treeitem', { name: 'What is LRU?' })).resolves.toBeVisible()
  })
})

describe('deck tree search', () => {
  beforeEach(foldEverything)

  it('shows the matches under their parents, then folds back', async () => {
    expect.hasAssertions()

    await openList()
    const user = userEvent.setup()
    const search = await screen.findByRole('searchbox', { name: 'Rechercher dans le plan' })
    const outline = within(screen.getByRole('tree', { name: 'Plan' }))
    await user.type(search, 'LRU')

    await expect(outline.findByRole('treeitem', { name: 'What is LRU?' })).resolves.toBeVisible()
    expect(outline.queryByRole('treeitem', { name: 'TTL?' })).toBeNull()

    await user.clear(search)

    expect(outline.queryByRole('treeitem', { name: 'What is LRU?' })).toBeNull()
  })

  it('says when nothing matches', async () => {
    expect.hasAssertions()

    await openList()
    await userEvent.type(
      await screen.findByRole('searchbox', { name: 'Rechercher dans le plan' }),
      'kafka',
    )

    await expect(screen.findByText('Aucun résultat')).resolves.toBeVisible()
  })
})
