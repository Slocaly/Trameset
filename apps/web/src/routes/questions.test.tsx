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

  it('lists a group once created and keeps it in local storage', async () => {
    expect.hasAssertions()

    await renderQuestions()
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Nouveau groupe' }))
    await user.type(screen.getByRole('textbox', { name: 'Nom du groupe' }), 'System design')
    await user.click(screen.getByRole('button', { name: 'Créer' }))

    await expect(screen.findByRole('heading', { name: 'System design' })).resolves.toBeVisible()
    expect(globalThis.localStorage.getItem('trameset:groups')).toContain('System design')
  })
})
