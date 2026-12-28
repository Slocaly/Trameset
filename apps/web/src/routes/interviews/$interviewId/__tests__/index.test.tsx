import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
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
  questionGroupCollection.insert({ createdAt: 1, id: 'deck-1', name: 'System design' })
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
  })

  it('says when the interview does not exist', async () => {
    expect.hasAssertions()

    await renderAt('/interviews/unknown')

    await expect(screen.findByText('Entretien introuvable')).resolves.toBeVisible()
  })
})
