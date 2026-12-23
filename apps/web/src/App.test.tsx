import { createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { App } from './App.tsx'
import { I18nextProvider } from 'react-i18next'
import { i18n } from './i18n/index.ts'
import { routeTree } from './router.ts'
import userEvent from '@testing-library/user-event'

async function renderAt(path: string): Promise<void> {
  const history = createMemoryHistory({ initialEntries: [path] })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(
    <I18nextProvider i18n={i18n}>
      <App router={router} />
    </I18nextProvider>,
  )
}

describe('app', () => {
  it('sends the home page to the interviews', async () => {
    expect.hasAssertions()

    await renderAt('/')

    await expect(screen.findByRole('heading', { name: 'Mes entretiens' })).resolves.toBeDefined()
    expect(screen.getByRole('link', { current: 'page', name: 'Mes entretiens' })).toBeDefined()
  })

  it('leads each menu entry to its page', async () => {
    expect.hasAssertions()

    await renderAt('/interviews')
    const user = userEvent.setup()

    await user.click(screen.getByRole('link', { name: 'Mes questions' }))

    await expect(screen.findByRole('heading', { name: 'Mes questions' })).resolves.toBeDefined()

    await user.click(screen.getByRole('link', { name: 'Paramètres' }))

    await expect(screen.findByRole('heading', { name: 'Paramètres' })).resolves.toBeDefined()

    await user.click(screen.getByRole('link', { name: 'Accueil Trameset' }))

    await expect(screen.findByRole('heading', { name: 'Mes entretiens' })).resolves.toBeDefined()
  })

  it('shows the menu in English when the language is English', async () => {
    expect.hasAssertions()

    await i18n.changeLanguage('en')
    await renderAt('/settings')

    await expect(screen.findByRole('heading', { name: 'Settings' })).resolves.toBeDefined()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeDefined()
    expect(screen.getByRole('link', { name: 'My questions' })).toBeDefined()
  })
})
