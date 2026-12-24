import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { i18n } from './i18n/index.ts'
import { routeTree } from './routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

async function renderAt(path: string): Promise<void> {
  const history = createMemoryHistory({ initialEntries: [path] })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
}

describe('router', () => {
  it('sends the home page to the interviews', async () => {
    expect.hasAssertions()

    await renderAt('/')

    await expect(screen.findByRole('heading', { name: 'Mes entretiens' })).resolves.toBeVisible()
    expect(screen.getByRole('link', { current: 'page', name: 'Mes entretiens' })).toBeVisible()
  })

  it('leads each menu entry to its page', async () => {
    expect.hasAssertions()

    await renderAt('/interviews')
    const user = userEvent.setup()

    await user.click(screen.getByRole('link', { name: 'Mes questions' }))

    await expect(screen.findByRole('heading', { name: 'Mes questions' })).resolves.toBeVisible()

    await user.click(screen.getByRole('link', { name: 'Paramètres' }))

    await expect(screen.findByRole('heading', { name: 'Paramètres' })).resolves.toBeVisible()

    await user.click(screen.getByRole('link', { name: 'Accueil Trameset' }))

    await expect(screen.findByRole('heading', { name: 'Mes entretiens' })).resolves.toBeVisible()
  })

  it('shows the menu in English when the language is English', async () => {
    expect.hasAssertions()

    await i18n.changeLanguage('en')
    await renderAt('/settings')

    await expect(screen.findByRole('heading', { name: 'Settings' })).resolves.toBeVisible()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'My questions' })).toBeVisible()
  })
})
