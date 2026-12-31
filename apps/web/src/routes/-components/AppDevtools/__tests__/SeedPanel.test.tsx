import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { SeedPanel } from '#src/routes/-components/AppDevtools/SeedPanel.tsx'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

async function openInterviewsWithSeedPanel(): Promise<void> {
  const history = createMemoryHistory({ initialEntries: ['/interviews'] })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(
    <>
      <RouterProvider router={router} />
      <SeedPanel />
    </>,
  )
}

describe('seed panel', () => {
  it('adds the sample interviews once, however often it is used', async () => {
    expect.hasAssertions()

    await openInterviewsWithSeedPanel()
    const user = userEvent.setup()
    const seed = await screen.findByRole('button', { name: 'Ajouter les données d’exemple' })
    await user.click(seed)
    await user.click(seed)

    await expect(screen.findByText('Données d’exemple ajoutées')).resolves.toBeVisible()
    expect(screen.getByRole('link', { name: /Camille Sample/u })).toBeVisible()
    expect(screen.getByRole('link', { name: /Robin Sample/u })).toBeVisible()
  })
})
