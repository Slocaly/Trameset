import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

async function renderInterviews(): Promise<void> {
  const history = createMemoryHistory({ initialEntries: ['/interviews'] })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
}

async function createInterview(user: ReturnType<typeof userEvent.setup>): Promise<void> {
  await user.click(await screen.findByRole('button', { name: 'Nouvel entretien' }))
  await user.type(screen.getByRole('textbox', { name: 'Nom de la personne interviewée' }), 'Ada')
  await user.click(screen.getByRole('combobox', { name: 'Paquet de questions' }))
  await user.click(await screen.findByRole('option', { name: 'System design' }))
  await user.type(screen.getByLabelText('Date'), '2026-03-14')
  await user.click(screen.getByRole('button', { name: 'Créer' }))
}

describe('interviews page', () => {
  it('invites the user to create a first interview when there is none', async () => {
    expect.hasAssertions()

    await renderInterviews()

    await expect(screen.findByText('Aucun entretien pour l’instant')).resolves.toBeVisible()
  })

  it('lists an interview once created', async () => {
    expect.hasAssertions()

    questionGroupCollection.insert({ createdAt: Date.now(), id: 'deck-1', name: 'System design' })
    await renderInterviews()
    const user = userEvent.setup()

    await createInterview(user)

    await expect(screen.findByRole('heading', { name: 'Ada' })).resolves.toBeVisible()
    expect(screen.getByText(/System design · 14 mars 2026/u)).toBeVisible()
  })

  it('asks for the missing fields', async () => {
    expect.hasAssertions()

    await renderInterviews()
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Nouvel entretien' }))
    await user.click(screen.getByRole('button', { name: 'Créer' }))

    await expect(
      screen.findByText('Saisissez le nom de la personne interviewée'),
    ).resolves.toBeVisible()
    expect(screen.getByText('Choisissez un paquet de questions')).toBeVisible()
    expect(screen.getByText('Choisissez une date')).toBeVisible()
  })
})
