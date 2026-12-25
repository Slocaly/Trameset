import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen, within } from '@testing-library/react'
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

    const sidebar = screen.getByRole('navigation', { name: 'Navigation principale' })

    expect(
      within(sidebar).getByRole('link', { current: 'page', name: 'Mes entretiens' }),
    ).toBeVisible()
  })
})

describe('navigation', () => {
  it('leads each sidebar entry to its page', async () => {
    expect.hasAssertions()

    await renderAt('/interviews')
    const user = userEvent.setup()
    const sidebar = screen.getByRole('navigation', { name: 'Navigation principale' })

    await user.click(within(sidebar).getByRole('link', { name: 'Mes questions' }))

    await expect(screen.findByRole('heading', { name: 'Mes questions' })).resolves.toBeVisible()

    await user.click(within(sidebar).getByRole('link', { name: 'Paramètres' }))

    await expect(screen.findByRole('heading', { name: 'Paramètres' })).resolves.toBeVisible()

    await user.click(within(sidebar).getByRole('link', { name: 'Accueil Trameset' }))

    await expect(screen.findByRole('heading', { name: 'Mes entretiens' })).resolves.toBeVisible()
  })

  it('leads each bottom bar entry to its page', async () => {
    expect.hasAssertions()

    await renderAt('/interviews')
    const user = userEvent.setup()
    const bottomBar = screen.getByRole('navigation', { name: 'Navigation principale (mobile)' })

    await user.click(within(bottomBar).getByRole('link', { name: 'Mes questions' }))

    await expect(screen.findByRole('heading', { name: 'Mes questions' })).resolves.toBeVisible()
    expect(
      within(bottomBar).getByRole('link', { current: 'page', name: 'Mes questions' }),
    ).toBeVisible()
  })
})

describe('language', () => {
  it('shows the menu in English when the language is English', async () => {
    expect.hasAssertions()

    await i18n.changeLanguage('en')
    await renderAt('/settings')

    await expect(screen.findByRole('heading', { name: 'Settings' })).resolves.toBeVisible()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
    expect(screen.getByRole('navigation', { name: 'Main navigation (mobile)' })).toBeVisible()
  })
})
