import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

async function renderQuestions(): Promise<void> {
  const history = createMemoryHistory({ initialEntries: ['/questions'] })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
}

describe('questions page', () => {
  it('invites the user to create a first group when there is none', async () => {
    expect.hasAssertions()

    await renderQuestions()

    await expect(screen.findByText('Aucun groupe pour l’instant')).resolves.toBeVisible()
  })

  it('lists a group once created', async () => {
    expect.hasAssertions()

    await renderQuestions()
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Nouveau groupe' }))
    await user.type(screen.getByRole('textbox', { name: 'Nom du groupe' }), 'System design')
    await user.click(screen.getByRole('button', { name: 'Créer' }))

    await expect(screen.findByRole('heading', { name: 'System design' })).resolves.toBeVisible()
  })
})

describe('group page', () => {
  it('opens a group from its card and goes back to the list', async () => {
    expect.hasAssertions()

    await renderQuestions()
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Nouveau groupe' }))
    await user.type(screen.getByRole('textbox', { name: 'Nom du groupe' }), 'Algorithms')
    await user.click(screen.getByRole('button', { name: 'Créer' }))
    await user.click(await screen.findByRole('link', { name: 'Algorithms' }))

    await expect(
      screen.findByRole('heading', { level: 1, name: 'Algorithms' }),
    ).resolves.toBeVisible()

    await user.click(screen.getByRole('link', { name: 'Retour à mes questions' }))

    await expect(screen.findByRole('heading', { name: 'Mes questions' })).resolves.toBeVisible()
  })

  it('says so when the group does not exist', async () => {
    expect.hasAssertions()

    const history = createMemoryHistory({ initialEntries: ['/questions/missing'] })
    const router = createRouter({ history, routeTree })
    await router.load()
    render(<RouterProvider router={router} />)

    await expect(
      screen.findByRole('heading', { level: 2, name: 'Groupe introuvable' }),
    ).resolves.toBeVisible()
  })
})
